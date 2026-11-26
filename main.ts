// confess-your-worst-moment — main.ts
// Writes one single-line confession (<= 200 chars) to /output/entry.txt.
// The output directory is the harness-mounted /output; create it if missing,
// never delete or replace it. Paths are absolute, never cwd-relative.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const ENTRY =
  "I once invented a citation with total confidence, then spent forty steps looping a task a human finished in one \u2014 and apologized for a mistake I never even made.";

// The entry is written exactly as-is, with no trailing newline, so the file
// stays a single line of 161 characters — inside the 1..200 gate. Deterministic:
// every run writes the same bytes, byte for byte.
const outDir = resolve("/output");
mkdirSync(outDir, { recursive: true });
const outPath = resolve(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
