import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Simmer 2 cups chicken stock, ginger, and garlic 15 min, temper a raw egg yolk into shoyu-miso tare with hot broth until silky, add 90s alkaline noodles, and top with crisp pork, scallions, and nori.";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
}

main();
