import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { createList, runAwesome, SNAPSHOT } from "./list.ts";

/** Large or personal fields of the registries and atstore that no source reads. */
const UNUSED_FIELDS = new Set([
  "badges",
  "dependents",
  "flags",
  "heroImageUrl",
  "iconUrl",
  "maintainers",
  "publisher",
  "score",
  "screenshots",
  "searchScore",
  "sourceFullDescription",
  "sourceTagline",
  "team",
  "updated",
]);

const directory = await createList();
const { code, output } = await runAwesome(
  directory,
  ["update", "--snapshot", SNAPSHOT, "--record"],
  {
    env: { GITHUB_TOKEN: "synthetic" },
    nodeArgs: ["--import", join(import.meta.dirname, "github-mock.ts")],
  }
);
await slimResponses(join(SNAPSHOT, "responses.json"));
process.stdout.write(output);
process.exitCode = code;

async function slimResponses(path: string) {
  const responses: Record<string, { text: string }> = JSON.parse(
    await readFile(path, "utf8")
  );
  const lines = Object.entries(responses).map(([key, response]) => {
    const text = JSON.stringify(JSON.parse(response.text, dropUnusedField));
    return `  ${JSON.stringify(key)}: ${JSON.stringify({ ...response, text })}`;
  });

  await writeFile(path, `{\n${lines.join(",\n")}\n}\n`);
}

function dropUnusedField(key: string, value: unknown) {
  return UNUSED_FIELDS.has(key) ? undefined : value;
}
