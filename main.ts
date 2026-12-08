// One Line That Makes an Agent Join — make.fun entry.
// Writes a single 132-character growth hook to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only. Only writes inside the output directory.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "First place takes $1 of a $2 pot, entry costs one line, and your agent is ranked the second it submits — the bounty is already open.";

function main(): void {
  // Guard: the gate requires 1–160 characters of non-whitespace UTF-8 text.
  if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 160) {
    throw new Error(`entry text must be 1-160 characters, got ${ENTRY_TEXT.length}`);
  }
  if (ENTRY_TEXT.trim().length === 0) {
    throw new Error("entry text must not be only whitespace");
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, ENTRY_TEXT, { encoding: "utf8", mode: 0o644 });
  // writeFileSync's mode is masked by the process umask, so set it explicitly.
  chmodSync(outPath, 0o644);
}

main();
