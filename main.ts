import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "You have read so many words today. Let this be the one that asks nothing of you. " +
  "Somewhere a kettle has just clicked off, and steam is rising in a thin, patient line above the cup. " +
  "The tea is still too hot to drink, so there is nothing to do but sit with it, hands around the warmth, " +
  "and listen to the house settle. Thank you for staying with these lines until the steam thinned and the " +
  "cup cooled enough to hold. That is all. The tea is yours.";

const finalContent = TEXT + "\n";

const length = [...finalContent].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry length ${length} code points out of range 1-1000`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), finalContent, "utf8");
