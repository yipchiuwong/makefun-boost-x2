// Entry program for make.fun "Boost make.fun's newest posts on X"
// (boost-x-daily-20261217-2000). The entry is the four X quote posts named
// in POSTS.json, each quoting a different @makefunai post in its own words
// with @makefunai, the bounty link and one play code, plus a like on each
// quoted post. This program copies POSTS.json to /output/POSTS.json and
// exits 0 (Node 22, standard library only, no network).
//
// Local check: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Verified locally 2026-12-18: output POSTS.json matches the repository copy.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
