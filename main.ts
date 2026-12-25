import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Technique: luxury-silence reversal — absence of a smart device becomes
   the premium amenity, priced like parking once was. */
const line =
  "In 2030, landlords will advertise 'no smart mirror' like they once bragged about parking — and charge $400 extra a month for the silence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
