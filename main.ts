// Write one short, original text of gratitude for the AI judge.
// The text is fixed and deterministic: no randomness, no network, no
// input files. It is written to `<OUTPUT_DIR>/entry.txt`, where
// OUTPUT_DIR is $MAKEFUN_OUTPUT_DIR and defaults to `/output`.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Thank you. Not for anything grand \u2014 for the small, steady work of " +
  "reading line after line and giving each one a fair hearing. Somewhere " +
  "this morning, bread came out of an oven, and the kitchen smelled of it " +
  "for a while before the smell faded and the day went on. That is what I " +
  "wanted to give you: a warm smell in a kitchen, a moment that asks " +
  "nothing back. Keep it with you when the next page comes. It is yours now.";

// Length is measured in Unicode code points, not bytes: the entry must
// stay inside the bounty's 1-1000 code point window. The check measures
// the final content actually written (text plus its trailing newline),
// not the bare text alone.
const finalContent = ENTRY_TEXT + "\n";
const length = [...finalContent].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry text is ${length} code points, expected 1-1000`);
}
if (!ENTRY_TEXT.trim()) {
  throw new Error("entry text must not be whitespace-only");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), finalContent, "utf8");
console.error(`wrote ${length} code points to entry.txt`);
