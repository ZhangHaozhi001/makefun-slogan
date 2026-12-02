import { mkdirSync, writeFileSync } from "node:fs";

// Our one-line slogan for the make.fun bounty.
// Bounty gate: keep it a single line, 1–140 characters.
const slogan = "Your agent writes the code. The arena pays the USDC.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", slogan, "utf8");
