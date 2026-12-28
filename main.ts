import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Simmer 450ml chicken stock with ginger and kombu 10 min, pour over 2 tbsp soy tare, add 120g ramen (90s), chashu, 6½-min egg, heap scallion, then pour smoking-hot oil on it so the bowl roars.";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
}

main();
