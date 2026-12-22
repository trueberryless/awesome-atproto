import { defineConfig } from "awesome-awesome";

import { accountInspection, accountMarkers } from "./src/account-markers.ts";
import { FEATURES } from "./src/features.ts";
import { rules, sections, SOURCE_IDS } from "./src/sections.ts";
import { atstore } from "./src/sources/atstore.ts";
import { GITHUB_THRESHOLDS, githubTopic } from "./src/sources/github.ts";
import { crates, npmPackages } from "./src/sources/registries.ts";
import { tangled } from "./src/sources/tangled.ts";

export default defineConfig({
  ...(FEATURES.accountMarkers && {
    inspection: accountInspection,
    markers: accountMarkers,
  }),
  name: "Awesome AT Protocol",
  repository: "https://github.com/trueberryless/awesome-atproto",
  rules,
  sections,
  sortPrefixes: ["@scope/"],
  // The first source that knows a project provides its title, URL and description.
  sources: [
    atstore(SOURCE_IDS.atstore),
    githubTopic("atproto"),
    githubTopic("bluesky"),
    githubTopic("at-protocol"),
    githubTopic("atprotocol"),
    npmPackages("npm:atproto", "keywords:atproto"),
    npmPackages("npm:bluesky", "keywords:bluesky"),
    npmPackages(SOURCE_IDS.lexicons, "keywords:lexicon keywords:atproto"),
    crates("crates:atproto", "atproto"),
    crates("crates:bluesky", "bluesky"),
    ...(FEATURES.tangled
      ? [
          tangled("tangled", [
            "microcosm.blue",
            "ngerakines.me",
            "nonbinary.computer",
            "tangled.org",
          ]),
        ]
      : []),
  ],
  thresholds: GITHUB_THRESHOLDS,
});
