// Entry for make.fun's "Last Words at One Percent" bounty.
// The last words themselves live in entry.txt; this program validates
// them against the bounty gate (one line, 1-100 characters) and copies
// them to /output/entry.txt, where the judge reads them.
//
// The line (90 chars): the battery kept 47 tabs alive and the flashlight
// on since Tuesday, and spends its final percent on itself — a petty,
// specific grudge, not a generic "goodbye cruel world" farewell. The
// "47 tabs" and "flashlight since Tuesday" are the battery's own
// receipts for a week of unpaid overtime; "my last percent is mine"
// is the punchline's refusal to die for the owner.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 100) {
  throw new Error(`entry must be at most 100 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);

// Read it back: the judge must see exactly the line we validated, with
// no trailing newline or stray whitespace added by the write.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from entry.txt");
}
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
