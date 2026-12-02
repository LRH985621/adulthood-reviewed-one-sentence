// Adulthood, Reviewed in One Sentence
// Writes the selected one-sentence product review of adult life to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Entry: "One star. Bought adulthood for freedom and got a leaking tap,
// a 6 a.m. alarm, and a back that sues me every time I sneeze."
// 25 words, 122 characters — inside the 1-160 char gate and the 25-word cap.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. Bought adulthood for freedom and got a leaking tap, a 6 a.m. alarm, and a back that sues me every time I sneeze.";

const MAX_WORDS = 25;
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function main(): void {
  // The sealed gate rejects anything outside 1-160 chars or only whitespace,
  // so check the same bounds here before writing.
  const chars = [...ENTRY].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry has ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const words = wordCount(ENTRY);
  if (words > MAX_WORDS) {
    throw new Error(`entry has ${words} words, over the 25-word cap`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt: ${words} words, ${chars} chars`);
}

main();
