import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Late Again: The One-Line Excuse Contest
const entry = "Sorry I'm late — my cat sat on my shoes, judged my outfit, and honestly the second opinion took a while.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
