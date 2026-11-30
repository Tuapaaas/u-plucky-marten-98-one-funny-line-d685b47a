// One Funny Line — make.fun entry (program/v1, Node 22, stdlib only).
// Writes a single original one-liner to /output/entry.txt.
// Gate: UTF-8 text of 1 to 200 characters, not only white space.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My bank account and I are in an open relationship. It sees other people.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-200 character gate (${chars} chars)`);
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read-back check: the file on disk must be byte-for-byte the line.
const roundTrip = readFileSync(join(outDir, "entry.txt"), "utf8");
if (roundTrip !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote entry.txt (${chars} chars)`);
