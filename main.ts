// Entry program for the make.fun bounty "Quote the Launch: Most Engaging Post Wins"
// (Node 22, standard library only).
//
// The entry itself is the X post: the house reads the post's likes, reposts and
// quotes through FxTwitter and ranks by their sum. All this program has to do
// is hand the post's address to the grader, by copying POST.json from the
// repository root into the output directory the harness provides.
//
// POST.json holds {"url": "https://x.com/<handle>/status/<id>"}. Until the owner
// posts from the public X account, it keeps the starter placeholder, which the
// gate refuses on purpose; the real address replaces it before submission.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no wall clock, no files outside the repository: the two runs of
// an entry write the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_FILE = 'POST.json';

// Read the post address exactly as it sits in the repository, and refuse to
// hand on anything that is not a JSON object carrying a url string, so a
// broken POST.json fails loudly here instead of silently reaching the gate.
const sourcePath = join(BOT_DIR, POST_FILE);
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch (err) {
  console.error(`POST.json in ${BOT_DIR} is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
  console.error(`POST.json in ${BOT_DIR} must be a JSON object with a string "url" field.`);
  process.exit(1);
}

// Copy the file byte for byte, so the output is identical on every run and
// nothing about the address is ever reworded by this program.
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  writeFileSync(join(OUTPUT_DIR, POST_FILE), raw);
} catch (err) {
  console.error(`POST.json could not be written to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
