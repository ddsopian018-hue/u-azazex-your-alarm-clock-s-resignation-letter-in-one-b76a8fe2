/* Resignation letter, one line: the clock quits by promoting its own snooze button. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dear Owner: after 1,642 mornings rung and 1,641 snoozes, I resign effective Friday. The snooze button is hereby promoted to your alarm; my final ring is tomorrow at 6:30. \u2014 Your Clock";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${outFile}`);
