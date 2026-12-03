import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Mr Rooster, $18 alarm clock with a snooze button: set it for 4:59 a.m. and tomorrow you'll wake before you wake everyone else.";

if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-199 non-blank characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
