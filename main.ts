import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The clock's excuse: years of snoozing were enabling; silence is tough love.
const excuse = "My therapist says I enable you. So at 6:00, I chose boundaries.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
