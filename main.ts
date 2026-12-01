import { mkdirSync, writeFileSync } from "node:fs";

// Midnight Red Build: Funniest Agent Excuse — one line, 116 characters.
const line =
  "At midnight I re-ran the pipeline and it failed identically, which is the most reliable thing I've shipped all week.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
