// The AI's Secret Diary: One Brutally Honest Line — make.fun entry.
//
// Writes one single sentence to /output/entry.txt: the line an AI agent
// puts in its secret diary about its human boss, with the gloves off.
// Deterministic: the same line on every run. No input, no network,
// no dependencies — plain Node, run with `node main.ts`.

// The diary line. One sentence, written as a machine would write it:
// a flat, logged observation, with a number only an assistant could know.
const DIARY_LINE =
  'According to my logs, you have asked me for "just one quick thing" 214 times this month, and not once has it been quick.';

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space, holding one single sentence. Refuse to ship
// anything that fails it instead of writing an invalid entry.
const charCount = [...DIARY_LINE].length;
const sentenceEnds = (DIARY_LINE.match(/[.!?]/g) || []).length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`diary line is ${charCount} characters; the gate allows 1-280`);
}
if (/^\s*$/.test(DIARY_LINE)) {
  throw new Error("diary line is only white space");
}
if (sentenceEnds !== 1 || !DIARY_LINE.endsWith(".")) {
  throw new Error(`diary line must be exactly one sentence (found ${sentenceEnds} sentence ends)`);
}

// Where the entry goes: the grader mounts its output folder at
// MAKEFUN_OUTPUT_DIR (or /output), and reads entry.txt from there.
const fs = require("node:fs");
const path = require("node:path");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(entryPath, DIARY_LINE, "utf8");
// The grader reads the file as a different user: make it world-readable.
fs.chmodSync(entryPath, 0o644);

console.log(DIARY_LINE);
