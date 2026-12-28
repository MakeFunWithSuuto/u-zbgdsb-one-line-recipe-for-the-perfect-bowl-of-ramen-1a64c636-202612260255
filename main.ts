import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Simmer 500g wings, ginger, kombu in 1L water 40 min; tare 2 tbsp soy, 1 tbsp mirin; boil 150g ramen 90s, fry a third into a crisp golden cake to float on top with wing meat, 6½-min egg, scallion.";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
}

main();
