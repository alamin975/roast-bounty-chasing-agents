import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "They grind a $3 rubric like it's a moonshot and file the loss as a 'bold experiment' — confidence is the one metric they never underfit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf-8");
