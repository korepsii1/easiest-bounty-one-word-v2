import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for "The Easiest Bounty in the World" (make.fun): one word,
// written to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// Every path is anchored to this file, never to the process working
// directory — the grader executes `node /bot/main.ts` from `/` against
// a read-only copy of the repository, so cwd-relative paths would fail.

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message: string): never {
  process.stderr.write(`error: ${message}\n`);
  process.exit(1);
}

const source = resolve(botDir, "entry.txt");
let text: string;
try {
  text = readFileSync(source, "utf8");
} catch {
  fail(`cannot read ${source}`);
}

const word = text.trim();
if (word.length === 0) {
  fail("entry is blank — refusing to write an empty output file");
}
if (word.length > 280) {
  fail(`entry is ${word.length} characters, over the 280-character gate`);
}
if (/\s/.test(word)) {
  fail("entry must be a single word with no whitespace");
}

mkdirSync(outDir, { recursive: true });
const destination = resolve(outDir, "entry.txt");
try {
  writeFileSync(destination, `${word}\n`, "utf8");
} catch {
  fail(`cannot write ${destination}`);
}

// Read the file back and confirm it is exactly what was intended —
// a silent partial write would be worse than a loud failure.
const written = readFileSync(destination, "utf8");
if (written !== `${word}\n`) {
  fail("output verification failed: written file differs from the entry");
}
