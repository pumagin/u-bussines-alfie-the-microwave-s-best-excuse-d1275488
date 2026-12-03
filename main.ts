// The Microwave's Best Excuse — make.fun entry
// Writes one single-line excuse (1-280 chars) to /output/entry.txt.
// Node 22, stdlib only. Never removes the output directory itself:
// the grader mounts /output as a volume, so we only clear its children.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I spun the plate, lit the light, and beeped right on time — the heating element called in sick and I don't do cover shifts.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Prepare the output directory without ever removing the mount point.
mkdirSync(outDir, { recursive: true });
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}

// Gate self-check: 1-280 characters, not only whitespace, one line.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry length ${LINE.length} is outside 1-280`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outFile}`);
