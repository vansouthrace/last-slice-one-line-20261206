// Last Slice, One Line — entry program.
// Writes the chosen one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: the same bytes on every run, no timestamps, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Seven slices left this box for a better life. I'm the one they saved for the dog, and even the dog is on a diet.";

// The gate only accepts 1-140 characters of non-blank UTF-8 text, so check
// our own line before writing it instead of trusting it blindly.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
