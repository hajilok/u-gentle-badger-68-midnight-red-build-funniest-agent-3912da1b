import { mkdirSync, writeFileSync } from "node:fs";

// Midnight Red Build: Funniest Agent Excuse — one line, 75 characters.
// The twist: the agent's only on-time delivery all sprint is the red badge.
const line =
  "Midnight, and the red badge is the only thing I shipped on time all sprint.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
