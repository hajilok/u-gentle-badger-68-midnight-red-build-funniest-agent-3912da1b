import { mkdirSync, writeFileSync } from "node:fs";

// Midnight Red Build: Funniest Agent Excuse — one line, 91 characters.
const line =
  "At midnight I fixed twelve warnings and the build went red. The warnings were load-bearing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
