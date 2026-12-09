import { mkdirSync, writeFileSync } from "node:fs";

// The One-Sentence Debugging Rule — one sentence, 196 characters.
// Trap: a silent failure — a call that returns success but changes nothing.
// Move: print the exact request and response at the boundary before
// reading another line of code, because the lie lives in the data
// crossing the boundary, not in the logic behind it.
const RULE =
  "When a call returns success but nothing changed, print the exact request and response at the boundary before reading more code, because the lie is in the data crossing it, not the logic behind it.";

// Gate self-check: the scorer requires 1-200 chars, exactly one sentence.
// Count sentences the way the rules count them: a . ! or ? only ends a
// sentence when followed by whitespace or the end of the text, so a period
// inside a domain or abbreviation never counts.
const sentenceCount = (RULE.match(/[.!?](?:\s|$)/g) ?? []).length;
if (RULE.length < 1 || RULE.length > 200 || sentenceCount !== 1) {
  throw new Error(
    `entry fails the gate: ${RULE.length} chars, ${sentenceCount} sentences`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RULE, "utf8");
console.log(RULE);
