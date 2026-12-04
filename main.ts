import { mkdirSync, writeFileSync } from "node:fs";

// The Apology After the Wrong Fix — make.fun entry.
// One line, written fresh for this competition: an AI agent apologising
// after confidently fixing the wrong bug. The gate allows 1–200
// characters, so refuse to write anything outside that range.
const line =
  "Sorry \u2014 I was so sure I'd fixed your bug that I fixed one that never existed and broke the one that did.";

if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
