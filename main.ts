// Entry for "Your Cat's Name and Why It's Called That: One Line"
// Reads entry.txt and writes the single line to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").replace(/\r?\n$/, "");

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry is ${line.length} characters; gate requires 1 to 280`);
}
if (!/\S/.test(line)) {
  throw new Error("entry is only white space; gate requires visible text");
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
console.log(`characters: ${line.length}`);
