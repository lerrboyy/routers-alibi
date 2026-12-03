// The Router's Alibi — make.fun entry #326
// Writes the router's one-line excuse to /output/entry.txt.
// The line is fixed by the design spec: a deliberate drop, framed as a
// late-night rescue, in the router's own voice. No randomness, no input,
// so every run produces byte-identical output.

import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I didn't drop you — I saw you were about to text your ex at 2 AM, so I took one for the team.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// The gate: UTF-8 text, 1 to 140 characters, not only whitespace,
// a single line with no trailing newline.
function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function clearOutputDirContents(dir: string): void {
  // Clear only the CONTENTS of /output. Never remove the directory
  // itself: the grader mounts it, and removing it fails the run.
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const name of readdirSync(dir)) {
    const target = join(dir, name);
    rmSync(target, { recursive: statSync(target).isDirectory(), force: true });
  }
}

validate(ENTRY);
clearOutputDirContents(OUT_DIR);
writeFileSync(OUT_FILE, ENTRY, "utf8");

// Read the file back and confirm it is byte-identical to the intended
// line: a stale or half-written entry.txt must fail loudly here,
// never silently reach the grader.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the intended line");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error("entry.txt byte length mismatch");
}
console.log(`verified ${OUT_FILE} (${ENTRY.length} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
