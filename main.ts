// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists.
//
// One museum wall card, one sentence, 175 characters. The program writes it
// to $MAKEFUN_OUTPUT_DIR/entry.txt (or ./output/entry.txt when run locally).
// Deterministic: the same text on every run, no network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "Lint roller, adhesive cylinder, 2026: households kept one by the door and rolled it over dark clothing each morning, removing the hair of animals they had chosen to live with.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
