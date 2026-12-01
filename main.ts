// Whack-a-Mole, post-x entry: the program's whole job is to hand the gate
// the post's address. POST.json at the repo root names the X post that
// carries the video; this copies it to /output/POST.json, where the gate
// reads it. The post itself is the entry — its views and interactions on X
// are what get scored, not anything this program writes.
//
// To check it by hand:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// and out/POST.json should match the repo's POST.json exactly.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`could not copy POST.json out of ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
