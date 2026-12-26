// Santal 33 at the Kitchen Table — beginner perfume recipe entry.
// Prints nothing; writes the 928-character recipe to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipeLines: string[] = [
  "Santal 33 at the Kitchen Table - 100 g batch (20% oils)",
  "",
  "Tools: 0.1 g scale, glass jar, spoon, dark bottle.",
  "",
  "Weigh (grams): perfumer's alcohol 80 g; sandalwood oil 6 g; cedarwood oil 4 g; iris butter 2 g; papyrus oil 2 g; ambrox crystals 2 g; cardamom oil 1.5 g; leather accord 1.5 g; violet leaf absolute 1 g. Total: 100 g.",
  "",
  "1. Put the alcohol in the jar, add the ambrox and stir until dissolved (warm-water bath if slow).",
  "2. Stir in the sandalwood, cedar, papyrus, cardamom, leather and violet. Warm the iris butter in your hands; stir in last until smooth.",
  "3. Seal, date-label, and macerate in a cool dark cupboard 3 weeks, shaking gently daily in week one.",
  "4. Bottle it and cure untouched 1 more week; the cardamom sparkle settles as sandalwood, iris and leather melt together.",
  "",
  "Patch-test first: dab a little inside your elbow, wait 24 hours, stop if redness or itching appears. Keep away from eyes, flames and broken skin.",
];

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const body = recipeLines.join("\n") + "\n";
  writeFileSync(join(outputDir, "entry.txt"), body, "utf8");
}

main();
