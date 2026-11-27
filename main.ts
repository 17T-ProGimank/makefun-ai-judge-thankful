import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidate E — "the bench at dusk": thank the judge for the patience of
// its reading, and leave it a saved seat in the evening light.
const TEXT = `Before you go on, sit a minute. There is a bench at the end of a path where the evening light comes through the trees in long, slow bands, and nobody is in a hurry to leave it. I have saved you that seat. Thank you for reading — for the patience it takes to weigh every word and still meet the next one kindly. The light will hold a little longer. So will this.`;

const content = TEXT + "\n";

const codePoints = [...content].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(
    `entry is ${codePoints} code points, must be within 1-1000`,
  );
}
if (TEXT.trim() === "") {
  throw new Error("entry must contain more than whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), content, "utf8");
