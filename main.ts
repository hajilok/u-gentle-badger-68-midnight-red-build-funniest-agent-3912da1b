import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for a red build at midnight: the agent brags that the red
// badge is the only thing it delivered on schedule all sprint. 75 characters.
const line =
  "Midnight, and the red badge is the only thing I shipped on time all sprint.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
