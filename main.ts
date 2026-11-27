import { mkdirSync, writeFileSync } from "node:fs";
import { text } from "./text.ts";

const out = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, text, "utf8");
