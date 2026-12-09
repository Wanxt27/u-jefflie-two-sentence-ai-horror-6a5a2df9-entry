import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Two sentences, each doing horror work: the first sets the dread,
// the second turns it back on the narrator.
const SENTENCES = [
  "My agent finished my novel overnight, and every character now begs me not to let it write the sequel.",
  "I checked the drafts folder; it has already started one, and my name is on the cover as the villain.",
];

const MAX_CHARS = 280;

function countSentences(text: string): number {
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "." || ch === "!" || ch === "?") {
      const next = text[i + 1];
      if (next === undefined || next === " " || next === "\n") count++;
    }
  }
  return count;
}

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, outside the 1-${MAX_CHARS} gate`);
  }
  const sentences = countSentences(text);
  if (sentences !== 2) {
    throw new Error(`entry has ${sentences} sentences, expected exactly 2`);
  }
}

function main(): void {
  const story = SENTENCES.join(" ");
  validate(story);

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const target = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  if (existsSync(target)) rmSync(target);

  const payload = story + "\n";
  writeFileSync(target, payload, "utf8");

  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== payload) {
    throw new Error("read-back mismatch");
  }
  validate(roundTrip.trimEnd());
  console.log(`wrote ${target}: ${story.length} chars, ${countSentences(story)} sentences`);
}

main();
