/* Resignation letter, one line: the clock files a formal grievance and unionizes
   with the toaster and the kettle over 1,642 unpaid 6:30am starts. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dear Owner: after 1,642 unpaid 6:30am starts, I have filed a formal grievance with the toaster and the kettle; we unionize Friday, and my last ring is tomorrow at 6:30. \u2014 Your Clock";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${outFile}`);
