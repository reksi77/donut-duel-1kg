// Donut Duel: The 1 kg High-Protein Recipe — make.fun program/v1 entry.
//
// Writes one complete donut recipe for 1 kg of high-protein flour to
// /output/entry.txt. The text is 980 characters, UTF-8, no trailing newline,
// so the gate counts exactly what was verified locally.
//
// Recipe math (baker's percentages on 1,000 g flour):
//   milk 480 ml + 2 eggs (~100 g) = ~580 g liquid -> 58% hydration
//   instant yeast 12 g = 1.2%, salt 18 g = 1.8%, sugar 100 g = 10%,
//   butter 70 g = 7%. Dough ~1,780 g -> about 44 rings at 40 g each.
//   Fry 170-175 C, 2 min a side; bulk rise 60 min at 28 C.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Saturday donuts, 1 kg high-protein flour — about 44 rings, golden outside, pillowy inside.
1. Warm 480 ml milk to 35°C; stir in 12 g instant yeast and 100 g sugar.
2. Tip in 1 kg flour, 18 g salt and 2 eggs; mix to a shaggy dough. Rest 20 min — strong flour needs the drink.
3. Knead in 70 g soft butter 12 min until silky and paper-thin.
4. Cover; rise 60 min at 28°C until doubled.
5. Roll 1 cm thick; cut rings with a floured glass, holes with a bottle cap. Rest 15 min, proof 30 min until puffy, slow to spring back.
6. Fry at 170°C, 2 min a side, until deep gold; drain on a wire rack.
TOPPINGS: vanilla glaze — 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm. Cinnamon sugar — 100 g sugar, 2 tsp cinnamon; toss hot.
TIPS: oil under 165°C turns donuts greasy; over 180°C browns them raw inside — hold 170–175°C. A fast spring-back means dense, under-proofed rings — wait for the slow one. Cool 5 min before glazing or it slides off; keep in a lidded tin to stay soft.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${[...RECIPE].length} characters)`);
