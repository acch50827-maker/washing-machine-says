// washing-machine-says — main.ts
// Writes one short line, in a washing machine's voice, to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only, no network, fully deterministic: the same line every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself: deadpan, doting, and entirely about the drum.
const LINE =
  "There is a coin in my drum. It has been there since March. I have named him. He pays no rent, and I have decided he is the manager now.";

// The sealed gate only accepts UTF-8 text of 1 to 280 characters that is not
// only whitespace. Check our own output against the same rule before writing.
function checkGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`line is ${chars} characters, outside the 1-280 gate`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
}

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return dir;
}

function main(): void {
  checkGate(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  // Read it back and prove the file on disk is exactly the line we checked.
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt on disk does not match the checked line");
  }
  console.error(`wrote entry.txt (${[...LINE].length} characters)`);
}

main();
