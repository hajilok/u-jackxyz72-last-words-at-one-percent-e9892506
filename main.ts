import { mkdirSync, writeFileSync } from "node:fs";

const line = "You spent my last percent checking I was at 1%, so congratulations: confirmed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
