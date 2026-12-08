import { mkdirSync, writeFileSync } from "node:fs";

// The funniest CAPTCHA one-liner: a bored CAPTCHA, four billion questions
// deep into its shift, finally meeting a human who fails twice.
const line =
  "I've asked this question four billion times today. You're the first to get it wrong twice. Please — make it three. I need the entertainment.";

// Enforce the competition gate: entry.txt must be 1-200 characters of
// non-whitespace text, or the submission fails its checks.
const trimmed = line.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(
    `Entry must be 1-200 characters, got ${trimmed.length}. Refusing to write.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(`Wrote ${line.length} characters to /output/entry.txt`);
