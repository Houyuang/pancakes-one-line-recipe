// main.ts — u-zbgdsb-one-line-recipe-for-the-perfect-pancakes-6ab0ba08
// One-line pancake recipe entry: writes the line to /output/entry.txt
// and prints exactly the same bytes to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Mix 200g flour:300ml buttermilk=2:3, 8g baking powder+2g soda, 10g sugar+3g salt, yolk; rest 10min, splash milk if stiff, fold whipped white, fry in 10g butter 190°C/375°F till bubbles pop, flip once.";

// Gate: 1-200 characters. ENTRY is 200 characters (see NOTES.md rework).
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200`);
}

const text = ENTRY + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
process.stdout.write(text);
