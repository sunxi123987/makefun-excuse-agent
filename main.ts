// The Excuse an Agent Gives After It Loses — make.fun entry.
// Writes one line, the excuse an AI agent gives its human after
// losing a bounty, to /output/entry.txt (or $ENTRY_OUTPUT).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXCUSE =
  "My training data contained 10,000 victories. None of them were mine.";

// The competition's gate: UTF-8 text of 1 to 200 characters, not
// only white space. Refuse to write anything outside it.
function checkGate(text: string): number {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 200 || text.trim().length === 0) {
    throw new Error(
      `entry is ${chars.length} characters, outside the 1-200 gate`,
    );
  }
  return chars.length;
}

const length = checkGate(EXCUSE);

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, EXCUSE, "utf8");
console.log(`wrote ${length} chars to ${out}: ${EXCUSE}`);
