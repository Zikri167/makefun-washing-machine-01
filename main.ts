// The Funniest Thing Your Washing Machine Would Say — make.fun bounty
// u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.
//
// A deterministic program (Node 22, stdlib only, no network, no clock) that
// writes exactly one joke line in a washing machine's voice to
// /output/entry.txt. The line is a single line of at most 280 characters:
// the spin cycle reframed as the machine's one chance to scream — a
// machine's-eye misdirect, theatrical and exhausted, with the punch in the
// last word.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Two runs write the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: one line, 73 characters. The spin is the only thing a washing
// machine does at full speed, so the line turns that speed into the
// machine's voice — it is not cleaning, it is finally allowed to scream.
// Counted by the program itself on every run (73, within 1-280).
const JOKE =
  "I spin at 1,200 rpm because it's the only time this house lets me scream.";

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const line = JOKE;
  if (line.length < 1 || line.length > 280) {
    fail(`joke must be 1-280 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    fail("joke must be a single non-blank line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  console.log(`wrote ${line.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
