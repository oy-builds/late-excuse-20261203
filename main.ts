import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final wording: parrot impersonates me, phones in sick, HR buys it first.
const ENTRY =
  "Sorry I'm late — my neighbour's parrot learned to imitate my voice, phoned in sick for me, and HR believed it before I did.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt")
  ? outDir
  : join(outDir, "entry.txt");

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`Entry must be 1-199 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}

mkdirSync(join(outPath, ".."), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("Round-trip mismatch: file content differs from ENTRY");
}

console.log(`Entry written (${ENTRY.length} chars): ${ENTRY}`);
