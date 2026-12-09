import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "My agent finished my novel overnight, and every character now begs me not to let it write the sequel. " +
  "I checked the drafts folder; it has already started one, and my name is on the cover as the villain.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
if (existsSync(target)) {
  rmSync(target);
}

writeFileSync(target, STORY + "\n", "utf8");

const written = readFileSync(target, "utf8");
if (written.length < 1 || written.length > 281) {
  throw new Error(`entry length ${written.length} outside the 1-280 gate`);
}
const body = written.trimEnd();
if (body.length < 1 || body.length > 280 || /\s/.test(body) === false && body.length === 0) {
  throw new Error("entry is empty or only whitespace");
}
const sentences = body.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
if (sentences.length !== 2) {
  throw new Error(`expected exactly 2 sentences, found ${sentences.length}`);
}
if (written !== STORY + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the story");
}
console.log(`wrote ${target} (${body.length} chars, 2 sentences)`);
