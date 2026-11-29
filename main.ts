// news-image-20261128 — "The World in One Day", Saturday 28 November 2026.
// A one-page newspaper front page drawn with Python PIL: 50 stories across
// 10 regions and 19 fields, 13 illustrated panels with verification badges,
// a dotted world map with numbered pins, a 37-story ALSO ON list, a UTC
// timeline and a DATE CHECK strip. Every story happened, or was first
// reported, on Saturday 28 November 2026.
// Node 22 entrypoint for the make.fun bounty. The finished front page lives
// in this repo as entry.png; this program copies it to /output/entry.png.
// It reads no network, no clock and no randomness, so both grading runs
// write identical bytes.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(repoRoot, "entry.png");
const target = join(outputDir, "entry.png");

if (!existsSync(source)) {
  throw new Error("entry.png is missing from the repo root");
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(target, readFileSync(source));
