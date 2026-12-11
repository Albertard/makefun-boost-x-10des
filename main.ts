// Boost X Daily 20261210-2000 — entry program.
//
// The entry itself is four posts of mine on X, each quoting a different
// fresh post by @makefunai, all from the one public account @ALCrypto22.
// The same account likes each quoted make.fun post first, and every one of
// my posts carries "make.fun" (or the @makefunai tag) plus one of my four
// play codes for this bounty. The score is the reposts, quotes and likes
// those four posts draw on X — 2 points per repost or quote, 1 per like —
// read by make.fun through FxTwitter after the deadline.
//
// This program does none of that scoring. Its only job is to take the list
// of my four post addresses, POSTS.json at the repository root, and lay an
// exact copy of it into the output directory the grader hands it
// (MAKEFUN_OUTPUT_DIR, default /output). The copy is byte-for-byte: the
// file is read as raw bytes and written back untouched, never re-encoded.
// The grader runs it twice and wants exit 0 with identical bytes both
// times, so the program is kept deliberately plain: standard library only,
// no network, no clock, nothing read from outside the repository. The
// house reads POSTS.json from the repo itself; this copy is only a
// determinism check.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Inside the grader's container these point at /bot and /output; locally
// they are overridden so the same command works from the repo root.
const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

let bytes: Buffer;
try {
  bytes = readFileSync(source);
} catch (err) {
  console.error(`could not read POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(target, bytes);
} catch (err) {
  console.error(`could not write POSTS.json to ${outputDir}: ${(err as Error).message}`);
  process.exit(1);
}
