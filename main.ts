// GODROT — one original final-boss name, written verbatim to /output/entry.txt.
// Node 22, no dependencies. Deterministic: the same bytes on every run.
import { mkdirSync, renameSync, writeFileSync } from "node:fs";

const NAME = "GODROT";

// Fail loudly instead of emitting an entry the sealed gate would score 0:
// 1–60 characters, 1–3 words, not only whitespace.
const words = NAME.trim().split(/\s+/).filter(Boolean);
if (
  NAME.length < 1 ||
  NAME.length > 60 ||
  words.length < 1 ||
  words.length > 3 ||
  NAME.trim().length === 0
) {
  throw new Error(`Invalid boss name ${JSON.stringify(NAME)}: must be 1–60 chars and 1–3 words.`);
}

mkdirSync("/output", { recursive: true });
// Atomic write: a partial write can never leave a stale entry behind.
const tmpPath = "/output/.entry.txt.tmp";
writeFileSync(tmpPath, NAME, "utf8");
renameSync(tmpPath, "/output/entry.txt");
