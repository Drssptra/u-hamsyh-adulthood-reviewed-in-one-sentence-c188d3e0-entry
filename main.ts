import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One-sentence product review of being an adult.
// 23 words, 120 characters, single line, plain text.
const SENTENCE =
  "★★☆☆☆ Would not recommend: adulthood is paying rent for a bed you only sleep in to recover from the job paying the rent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", { encoding: "utf8" });
chmodSync("/output/entry.txt", 0o644);
