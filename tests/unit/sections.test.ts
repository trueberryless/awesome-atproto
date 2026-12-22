import { classify, parseConfig, type Signals } from "awesome-awesome";
import { describe, expect, test } from "vitest";

import config from "../../awesome.config.ts";
import { APP_SECTIONS, getAppSection } from "../../src/app-sections.ts";

const SIGNALS: Signals = {
  bin: false,
  isTemplate: false,
  keywords: [],
  languages: [],
  names: [],
  peerDependencies: [],
  topics: [],
};
const parsed = parseConfig(config);

function getSection(
  signals: Partial<Signals>,
  source = "github:atproto",
  section?: string
) {
  return classify(parsed, {
    signals: { ...SIGNALS, ...signals },
    sources: [{ id: source, section }],
    title: "Example",
  })?.section;
}

describe("rules", () => {
  test.each([
    [{ topics: ["starter", "cli"] }, "starters"],
    [{ isTemplate: true, topics: ["bot"] }, "starters"],
    [{ topics: ["codegen", "pds"] }, "lexicons"],
    [{ topics: ["bot", "labeler"] }, "trust-safety"],
    [{ topics: ["firehose", "relay"] }, "infrastructure"],
    [{ topics: ["feed-generator", "jetstream"] }, "firehose"],
    [{ topics: ["bot", "oauth"] }, "bots-feeds"],
    [{ topics: ["cli", "did"] }, "identity"],
    [{ languages: ["Go"], topics: ["cli"] }, "tools"],
    [{ languages: ["Kotlin"] }, "sdks/jvm"],
    [{ languages: ["Java"] }, "sdks/jvm"],
    [{ languages: ["TypeScript"] }, undefined],
  ])("sorts the repository %j into %s", (signals, expected) => {
    expect(getSection(signals)).toBe(expected);
  });

  test.each([
    ["npm:atproto", {}, "sdks/typescript"],
    ["npm:atproto", { bin: true }, "tools"],
    ["npm:bluesky", { keywords: ["moderation"] }, "trust-safety"],
    ["npm:lexicon", {}, "lexicons"],
    ["crates:atproto", { languages: ["Rust"] }, "sdks/rust"],
  ])("sorts a package from %s with %j into %s", (source, signals, expected) => {
    expect(getSection(signals, source)).toBe(expected);
  });

  test("only lists repositories of apps with a homepage", () => {
    const signals = { topics: ["client"] };

    expect(getSection(signals, "github:atproto", "homepage")).toBe(
      "apps/other"
    );
    expect(getSection(signals)).toBeUndefined();
  });

  test("keeps atstore apps in their subsection whatever their language is", () => {
    const signals = { languages: ["Swift"] };

    expect(getSection(signals, "atstore", "photo")).toBe("apps/photo");
    expect(getSection(signals, "atstore")).toBe("apps/other");
  });
});

describe("getAppSection", () => {
  test("ignores the order of the tags", () => {
    expect(getAppSection(["social", "photo"])).toBe("photo");
    expect(getAppSection(["photo", "social"])).toBe("photo");
  });

  test("returns nothing for unmapped tags", () => {
    expect(getAppSection(["crochet"])).toBeUndefined();
  });

  test("has every tag only once", () => {
    const tags = APP_SECTIONS.flatMap(({ tags }) => tags);

    expect(new Set(tags).size).toBe(tags.length);
  });
});
