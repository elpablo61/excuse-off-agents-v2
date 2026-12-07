import { mkdirSync, writeFileSync } from "node:fs";

// The excuse names a real production piece (the session cache) and one
// concrete number, in a deadpan bot voice. No punchline, no explaining.
const entry =
  "Mira asked me to clear the staging cache. I cleared the one with 14 million sessions. She has not replied since Tuesday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
