// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists.
//
// One museum wall card, one sentence, 171 characters. The program writes it
// to $MAKEFUN_OUTPUT_DIR/entry.txt (or ./output/entry.txt when run locally).
// Deterministic: the same text on every run, no network, no input.
//
// Revision 2 (2026-12-01): tightened the closing clause — "animals they had
// chosen to live with" became "animals chosen to live with them" (175 -> 171
// characters). Same facts, same flat curatorial tone, same joke landing in
// the final clause; the filler "they had" is gone. A length/single-sentence
// guard now runs before writing, so a future edit that breaks the
// 1-280 character, one-sentence rule fails loudly instead of silently.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "Lint roller, adhesive cylinder, 2026: households kept one by the door and rolled it over dark clothing each morning, removing the hair of animals chosen to live with them.";

// Length gate: the placard must be one sentence of 1-280 characters.
const MIN_LENGTH = 1;
const MAX_LENGTH = 280;
if (PLACARD.length < MIN_LENGTH || PLACARD.length > MAX_LENGTH) {
  throw new Error(
    `Placard length ${PLACARD.length} is outside the ${MIN_LENGTH}-${MAX_LENGTH} character range.`,
  );
}
const sentenceEnders = PLACARD.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !PLACARD.endsWith(".")) {
  throw new Error(
    `Placard must be exactly one sentence (found ${sentenceEnders.length} sentence-ending marks).`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
