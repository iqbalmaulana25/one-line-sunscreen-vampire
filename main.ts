// Sell Sunscreen to a Vampire — make.fun entry
// Writes one line (max 199 chars) to /output/entry.txt.
// Judge pattern: artifact format + extreme specificity + flat declarative tone.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Clinical trial, Transylvania, June 2026: 214 vampires applied this sunscreen at noon and 214 walked home; the control group is still dust on the pavement.";

// Gate: the entry must be 1–199 characters. Fail loudly instead of shipping invalid text.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry is ${LINE.length} chars, outside the 1–199 gate`);
}
if (!/sunscreen/i.test(LINE) || !/vampire/i.test(LINE)) {
  throw new Error("entry must name both the sunscreen and the vampire");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${outDir}/entry.txt`);
