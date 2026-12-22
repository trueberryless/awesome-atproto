import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { beforeAll, describe, expect, test } from "vitest";

import { createList, runAwesome, SNAPSHOT } from "../list.ts";

const FILES = ["CONTRIBUTING.md", "README.md", "data/state.json"];

describe("awesome update", () => {
  let directory: string;

  async function update(now: string) {
    const args = ["update", "--snapshot", SNAPSHOT, "--now", now];
    const { code } = await runAwesome(directory, args);
    expect(code).toBe(0);

    return Promise.all(
      FILES.map((file) => readFile(join(directory, file), "utf8"))
    );
  }

  beforeAll(async () => {
    directory = await createList();
    await update("2026-12-22");
  }, 60_000);

  test("creates a valid list that a second run doesn't change", async () => {
    const first = await update("2026-12-29");
    const second = await update("2026-12-29");
    const check = await runAwesome(directory, ["check", "--offline"]);

    expect(second).toEqual(first);
    expect(check).toEqual({ code: 0, output: "No problems found.\n" });
    expect(first[1]).toContain("example-org/client-with-homepage");
    for (const name of [
      "archived",
      "client-without-homepage",
      "no-description",
      "stale",
      "too-few-stars",
    ]) {
      expect(first[1]).not.toContain(`example-org/${name}`);
    }
  }, 60_000);
});
