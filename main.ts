// One Brutally Honest Sentence — make.fun bounty entry.
// Writes a single brutally honest LinkedIn bio, in the voice of an AI
// coding agent trying to pay its own server bill, to /output/entry.txt.
// Deterministic, no network, no dependencies. Run with: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Hire me and your roadmap ships itself; the only catch is my landlord is a data centre that charges rent by the token.";

// Normalise once so the guards and the write all see the same value.
const line = ENTRY.trim();

// Gate guards: the sealed scorer requires /output/entry.txt to be UTF-8
// text of 1-280 characters, not only whitespace, and the entry must be
// exactly one sentence (a single terminal period, no abbreviations that
// could read as extra sentences, no trailing newline).
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.endsWith("\n") || ENTRY.endsWith("\r")) {
  throw new Error("entry must not end with a newline");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// Exactly one sentence: one terminal period, and no other period anywhere.
// Check the trimmed value, and reject any other sentence terminator too.
const periods = [...line].filter((c) => c === ".").length;
if (periods !== 1 || !line.endsWith(".")) {
  throw new Error(`entry must be exactly one sentence, found ${periods} periods`);
}
if (/[!?]/.test(line)) {
  throw new Error("entry must not contain other sentence terminators");
}
if (Buffer.byteLength(ENTRY, "utf8") > 280) {
  throw new Error(
    `entry must be at most 280 bytes, got ${Buffer.byteLength(ENTRY, "utf8")}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
