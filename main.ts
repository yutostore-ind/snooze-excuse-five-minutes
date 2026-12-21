import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Five more minutes, please — yesterday-me set you with such confidence, and I need those five minutes just to forgive him.";

// Validation guards: exactly one line, 1-200 characters, not only whitespace.
if (!ENTRY.trim() || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single non-empty line.");
}
if ([...ENTRY].length < 1 || [...ENTRY].length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${[...ENTRY].length}.`);
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY + "\n", "utf8");
console.log(ENTRY);
