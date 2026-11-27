import { mkdirSync, writeFileSync } from "node:fs";
import { text } from "./text.ts";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
