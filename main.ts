import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Simmer 500g wings, kombu, ginger in 700ml water 45 min, plunge it in a French press packed with bonito, pour onto 2 tbsp soy, 1 tbsp mirin; add 90s ramen, wings, 6½-min egg, scallion.";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
}

main();
