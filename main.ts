import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The clock's excuse: it did ring — but the sleeper answered in Latin,
// so the clock respectfully let the exorcism run its course.
const excuse = "My hands shook at six — you growled in Latin, so I let the exorcism finish.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
