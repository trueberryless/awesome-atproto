import { execFile } from "node:child_process";
import { copyFile, mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = join(import.meta.dirname, "..");
const CLI = join(ROOT, "node_modules/awesome-awesome/dist/cli.mjs");

export const SNAPSHOT = join(import.meta.dirname, "cassettes/snapshot");

/** Creates a list with the config and the data of this repository, but without its state. */
export async function createList(): Promise<string> {
  const directory = await mkdtemp(join(tmpdir(), "awesome-atproto-"));
  const config = pathToFileURL(join(ROOT, "awesome.config.ts")).href;

  await mkdir(join(directory, "data"));
  await writeFile(
    join(directory, "awesome.config.ts"),
    `export { default } from ${JSON.stringify(config)};\n`
  );
  for (const file of ["README.template.md", "data/curated.yaml"]) {
    await copyFile(join(ROOT, file), join(directory, file));
  }

  return directory;
}

export async function runAwesome(
  directory: string,
  args: string[],
  { env = {}, nodeArgs = [] }: RunOptions = {}
): Promise<{ code: number; output: string }> {
  return new Promise((resolve) => {
    execFile(
      process.execPath,
      [...nodeArgs, CLI, ...args, "--cwd", directory],
      { env: { ...process.env, ...env }, maxBuffer: 2 ** 26 },
      (error, stdout, stderr) =>
        resolve({
          code: typeof error?.code === "number" ? error.code : error ? 1 : 0,
          output: stdout + stderr,
        })
    );
  });
}

interface RunOptions {
  env?: Record<string, string>;
  nodeArgs?: string[];
}
