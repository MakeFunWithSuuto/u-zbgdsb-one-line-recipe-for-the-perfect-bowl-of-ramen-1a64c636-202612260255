import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Simmer 500g wings, ginger in 700ml water 45 min; paint the bowl with 2 tbsp miso + 1 tsp mirin, torch till blistered black, flood with broth to melt the smoky crust; 120g ramen (90s), wings, egg.";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
}

main();
