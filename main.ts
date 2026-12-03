// One-Star Earth: An Alien's Verdict — make.fun entry.
// Writes a two-sentence one-star review of Earth to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The hotel promised an ocean view and delivered a car park, which the host called 'parking-adjacent luxury.' One star; the only good thing about Earth is that you can leave it.";

// Gate: entry.txt must be UTF-8 text of 1 to 250 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 250 || !ENTRY.trim()) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-250 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
