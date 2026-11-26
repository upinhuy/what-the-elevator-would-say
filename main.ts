// What the Elevator Would Say — make.fun entry
// Program writes a single funny line, in the elevator's own voice,
// to /output/entry.txt (1-120 characters, UTF-8, one line).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the elevator as the building's most unappreciated worker.
// Twenty years of carrying everyone, and nobody ever asks how ITS day is.
const ENTRY =
  "I've carried you up and down for twenty years and nobody has ever asked how my day is going.";

// Gate check, same shape as the house gate: 1-120 chars, one line, not blank.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`Entry is ${ENTRY.length} characters, must be 1-120.`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("Entry must be a single non-blank line.");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
console.log(ENTRY);
