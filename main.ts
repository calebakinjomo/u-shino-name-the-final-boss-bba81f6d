// GODROT — one original final-boss name, written verbatim to /output/entry.txt.
// Node 22, no dependencies. Deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const NAME = "GODROT";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
