import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildDigest, type CatalogState } from "../generator/digest.ts";
import type { LatestState } from "../store/latest.ts";
import { loadSnapshots } from "../store/snapshots.ts";
import { logger } from "../utils/logger.ts";

export interface DigestOptions {
  root: string;
  /** Written here, or to stdout without it. */
  outPath?: string;
}

const PROJECTS = "projects.yaml";
const LATEST = "data/latest.json";
const SNAPSHOTS = "data/snapshots";

/**
 * Compares the working tree with the newest release tag reachable from HEAD.
 * Needs the tags and their commits, so a shallow clone fails here.
 */
export function runDigestCommand({ root, outPath }: DigestOptions): void {
  const git = (...args: string[]): string =>
    execFileSync("git", args, { cwd: root, encoding: "utf-8", maxBuffer: 64 * 1024 * 1024 });
  const read = (file: (path: string) => string): CatalogState => ({
    yamlContent: file(PROJECTS),
    latest: JSON.parse(file(LATEST)) as LatestState,
  });

  const tag = git("describe", "--tags", "--abbrev=0", "--match", "v[0-9]*").trim();
  const digest = buildDigest(
    read((path) => git("show", `${tag}:${path}`)),
    read((path) => readFileSync(resolve(root, path), "utf-8")),
    tag,
    loadSnapshots(resolve(root, SNAPSHOTS)),
  );
  if (outPath) {
    writeFileSync(outPath, digest);
    logger.info(`Wrote the changes since ${tag} to ${outPath}`);
  } else {
    process.stdout.write(digest);
  }
}
