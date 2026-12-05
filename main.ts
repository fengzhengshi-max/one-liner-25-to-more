// Turn $25 Into More in 7 Days: One Line — make.fun entry.
//
// The program writes a one-line plan for turning $25 into as much money as
// possible within 7 days to /output/entry.txt. The plan is a fixed string:
// the same input always produces the same file, so the two grading runs are
// byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN =
  "Split $25: $12 on bucket, soap and sponges, $13 on flyers — start washing cars Monday, 10 cars at $15 each is $150 by Sunday, or resell the kit for $20 if nobody books.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PLAN, "utf8");

console.log(`Wrote ${PLAN.length} characters to ${outPath}:`);
console.log(PLAN);
