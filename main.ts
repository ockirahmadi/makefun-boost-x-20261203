// Boost X entry program (Node 22, standard library only).
//
// The entry itself is the four X posts listed in POSTS.json. This program
// only passes that file on to the grader untouched: it reads POSTS.json
// from the repository root and writes the very same bytes into the
// output directory, then finishes with exit code 0.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? 'out';

function main(): void {
  const source = join(botDir, 'POSTS.json');
  const target = join(outDir, 'POSTS.json');

  // Read the whole file as raw bytes; a Buffer keeps every byte as-is,
  // so what gets written out is identical to what was read in.
  const bytes = readFileSync(source);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(target, bytes);
}

try {
  main();
} catch (err) {
  console.error(`main.ts: ${(err as Error).message}`);
  process.exit(1);
}
