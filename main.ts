// houseplant-complaint-20261203: the single text a houseplant sends its owner
// after a week without water. Gate: 1-140 characters AND at most 20 words,
// one line, in the plant's own voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;
const MAX_WORDS = 20;
const ENTRY =
  "Day 7. My soil is a desert, my leaves are chips, and you walked past me to water the lawn.";

const chars = [...ENTRY].length;
const words = ENTRY.split(/\s+/).filter(Boolean).length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (words > MAX_WORDS) {
  throw new Error(`entry is ${words} words, over the ${MAX_WORDS} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// A doubled space reads as a typo, not a text message.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
// The brief rewards originality: no photosynthesis, drama-queen or bare-water-me.
if (/photosynthesis|drama queen|water me/i.test(ENTRY)) {
  throw new Error("entry leans on a recycled plant joke");
}
if (!/Day 7/i.test(ENTRY)) {
  // The brief demands a text after a week without water: the week must show.
  throw new Error("entry should read as a houseplant's text after a week");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(
  `OK: ${chars}/${LIMIT} chars, ${words}/${MAX_WORDS} words written to ${join(outDir, "entry.txt")}`,
);
