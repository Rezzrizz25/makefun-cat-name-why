// Entry for "Your Cat's Name and Why It's Called That: One Line"
// Reads entry.txt and writes the single line to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space.

import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Gate bounds from the kit's competition.yaml: 1 to 280 characters.
const MAX_CHARS = 280;
const MIN_CHARS = 1;

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

// Fail loudly (instead of a raw ENOENT stack trace) when the entry is missing.
if (!existsSync(entryPath)) {
  throw new Error(`entry.txt not found at ${entryPath}; cannot produce /output/entry.txt`);
}

// trimEnd so trailing whitespace/newlines never inflate the character count
// or sneak a blank line into the single-line entry.
const raw = readFileSync(entryPath, "utf8");
const line = raw.trimEnd();

if (line.length < MIN_CHARS) {
  throw new Error(
    `entry is empty after trimming; gate requires ${MIN_CHARS} to ${MAX_CHARS} characters`
  );
}
if (line.length > MAX_CHARS) {
  throw new Error(
    `entry is ${line.length} characters; gate requires ${MIN_CHARS} to ${MAX_CHARS}`
  );
}
if (!/\S/.test(line)) {
  throw new Error("entry is only white space; gate requires visible text");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line; found an embedded newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Validation summary: every gate check above passed, so the entry is
// confirmed as one visible, single-line text inside the 1–280 char gate.
const checks = [
  `non-empty (${line.length} >= ${MIN_CHARS})`,
  `within limit (${line.length} <= ${MAX_CHARS})`,
  "contains visible text",
  "single line (no embedded newline)",
];
console.log(line);
console.log(`characters: ${line.length}`);
console.log(`validation: OK — ${checks.join("; ")}`);
console.log("wrote /output/entry.txt");
