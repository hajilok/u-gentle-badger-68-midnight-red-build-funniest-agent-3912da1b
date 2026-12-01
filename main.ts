import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for a red build at midnight: the build's only passing test
// is the one that detects its own redness. 85 characters.
const line =
  "Midnight, and the only test still passing is the one that checks if the build is red.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
