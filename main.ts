// The Router's Alibi — make.fun program/v1 entry.
//
// A tiny deterministic program: it assembles one fixed comedic line —
// the excuse a WiFi router gives for dropping a call at the worst
// possible moment — and writes it to entry.txt in the output folder.
// No input, no randomness, no clock: every run produces the same file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The alibi, in three beats: the crime, the confession, the cheek.
// A doctor's call cut mid-diagnosis, reframed by the router as mercy.
const BEATS: string[] = [
  "I dropped your call right as your doctor said 'your results are—'.",
  "Even I couldn't take the suspense.",
  "You're welcome for the extra day.",
];

function alibi(): string {
  return BEATS.join(" ");
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  const line = alibi();
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`alibi must be 1-140 characters, measured ${chars}`);
  }
  const target = outputPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
  // The scorer runs this program twice and compares the outputs, so the
  // file on disk must be the line byte for byte — prove it before exit.
  if (readFileSync(target, "utf8") !== line) {
    throw new Error("written entry does not match the alibi line");
  }
}

main();
