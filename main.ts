// Donut Duel: The 1 kg High-Protein Recipe
// make.fun bounty u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
//
// A complete, beginner-proof donut recipe built on exactly 1 kg of
// high-protein (bread) flour. Every amount is given in grams, every step
// carries its time and temperature, and the program validates its own
// numbers (baker's percentages, dough weight, yield) before printing.
//
// Run:  node main.ts        (Node >= 22, no dependencies, no network)
// Output is fully deterministic: same input, same printed recipe, every run.

type Ingredient = {
  name: string;
  grams: number;
  bakersPct: number; // percent of flour weight
  note: string;
};

type Step = {
  phase: string;
  title: string;
  minutes: string;
  temp: string;
  detail: string;
};

type Glaze = {
  name: string;
  ingredients: string[];
  method: string;
};

const FLOUR_GRAMS = 1000;

const ingredients: Ingredient[] = [
  { name: "High-protein (bread) flour", grams: 1000, bakersPct: 100, note: "11.5-13% protein; the backbone of the chew" },
  { name: "Instant yeast", grams: 11, bakersPct: 1.1, note: "exactly one 11 g sachet — no scale-guessing" },
  { name: "Granulated sugar", grams: 100, bakersPct: 10, note: "feeds the yeast and browns the crust" },
  { name: "Fine sea salt", grams: 15, bakersPct: 1.5, note: "never pour directly onto the yeast" },
  { name: "Large eggs", grams: 100, bakersPct: 10, note: "2 eggs, about 50 g each, room temperature, beaten" },
  { name: "Whole milk", grams: 420, bakersPct: 42, note: "420 ml, lukewarm at 35-38 C (95-100 F)" },
  { name: "Unsalted butter", grams: 80, bakersPct: 8, note: "softened, added in 3 pieces while kneading" },
  { name: "Vanilla extract", grams: 10, bakersPct: 1, note: "2 teaspoons (10 ml)" },
];

const steps: Step[] = [
  {
    phase: "1. Wake the yeast",
    title: "Warm milk + yeast",
    minutes: "5-10 min rest",
    temp: "milk 35-38 C",
    detail:
      "Pour the lukewarm milk into a bowl, whisk in the yeast and 1 tablespoon of the sugar. " +
      "Rest 5-10 minutes until foamy on top. If nothing foams, the yeast is dead — start again with a fresh sachet.",
  },
  {
    phase: "2. Mix",
    title: "Bring the dough together",
    minutes: "3-4 min",
    temp: "room temp",
    detail:
      "In a large bowl mix the flour, remaining sugar and salt. Pour in the yeasty milk, the beaten eggs and the vanilla. " +
      "Stir with a wooden spoon until no dry flour is left and a shaggy dough forms.",
  },
  {
    phase: "3. Knead",
    title: "Knead to windowpane",
    minutes: "10-12 min",
    temp: "dough 24-26 C",
    detail:
      "Turn out onto a clean counter and knead 10-12 minutes. Add the softened butter in 3 pieces during the last 4 minutes, " +
      "kneading each piece in before the next. Stop when the dough is smooth, elastic and passes the windowpane test: " +
      "a stretched piece thins to see-through without tearing.",
  },
  {
    phase: "4. Bulk proof",
    title: "First rise",
    minutes: "60-75 min",
    temp: "26-28 C",
    detail:
      "Shape into a ball, place seam-down in a lightly oiled bowl, cover with cling film or a damp cloth. " +
      "Leave in a warm spot (inside the oven with only the light on works) until doubled in size — about 60-75 minutes.",
  },
  {
    phase: "5. Divide & shape",
    title: "24 rings",
    minutes: "15 min + 10 min rest",
    temp: "room temp",
    detail:
      "Gently press the air out. Weigh the dough and divide into 24 pieces of 72 g each. Roll each into a smooth ball, " +
      "flatten to a 1.5 cm thick disc, and cut a 2.5 cm hole in the centre (a piping tip works). Cover and rest 10 minutes so the gluten relaxes.",
  },
  {
    phase: "6. Final proof",
    title: "Second rise",
    minutes: "30-40 min",
    temp: "27-29 C",
    detail:
      "Place the rings on parchment squares, well spaced, and cover loosely. Proof 30-40 minutes until puffy and " +
      "about 1.5x their size. Use the poke test: press gently — it should spring back slowly in 2-3 seconds. " +
      "Springs back instantly: not ready yet. Stays dented: over-proofed, re-roll and proof again briefly.",
  },
  {
    phase: "7. Fry",
    title: "Golden, not greasy",
    minutes: "60-75 s per side",
    temp: "oil 175-180 C",
    detail:
      "Heat 5 cm of neutral oil (sunflower or canola) in a heavy pot to 175-180 C — use a thermometer, do not guess. " +
      "Fry 3-4 donuts at a time, lowering each in on its parchment square and peeling the paper off after 10 seconds. " +
      "60-75 seconds per side until deep golden brown; the centre should reach at least 90 C. Lift out and drain.",
  },
  {
    phase: "8. Drain & glaze",
    title: "Finish while warm",
    minutes: "2 min drain, glaze within 10 min",
    temp: "still warm",
    detail:
      "Drain on a wire rack for 2 minutes — never flat on paper towels, trapped steam makes soggy bottoms. " +
      "Dip the tops in a glaze while the donuts are still warm so it sets thin and glossy.",
  },
];

const glazes: Glaze[] = [
  {
    name: "A. Classic Vanilla Bean Glaze",
    ingredients: [
      "200 g icing (powdered) sugar, sifted",
      "45 ml whole milk",
      "5 ml vanilla extract (1 tsp)",
      "1 pinch fine salt",
    ],
    method:
      "Whisk everything until smooth and ribbon-like. If it is too thick, add milk 5 ml at a time; too thin, add sugar 1 tablespoon at a time. " +
      "Dip the top of each warm donut, let the excess drip off, set on the rack. Sprinkle with rainbow sprinkles while wet if you like.",
  },
  {
    name: "B. Dark Chocolate Ganache Glaze",
    ingredients: [
      "150 g dark chocolate (55-70% cocoa), finely chopped",
      "90 ml heavy cream",
      "15 g unsalted butter",
      "5 ml vanilla extract (1 tsp)",
      "optional: 40 g roasted peanuts, finely chopped, to sprinkle",
    ],
    method:
      "Heat the cream until just steaming (do not boil), pour over the chocolate, rest 2 minutes, then stir from the centre out until glossy. " +
      "Stir in the butter and vanilla. Cool 5 minutes until it coats a spoon, then dip the tops. Sprinkle with peanuts before it sets.",
  },
];

const tips: string[] = [
  "1. TRUST THE THERMOMETER, NOT THE CLOCK — Oil below 170 C soaks in and the donut turns greasy; oil above 185 C browns the outside while the centre stays raw. Hold 175-180 C the whole fry, letting the oil come back to temperature for 30 seconds between batches.",
  "2. PROOF BY FEEL, NOT BY TIME — Kitchens differ, so the clock lies. The poke test never does: press the dough gently — slow spring-back in 2-3 seconds means fry now; instant spring-back means wait; a dent that stays means it over-proofed, so re-roll and proof again briefly.",
  "3. FRY FEW, DRAIN HIGH, GLAZE WARM — Crowding the pot drops the oil temperature and invites grease, so fry 3-4 at a time. Drain on a wire rack, never flat on paper, so steam escapes instead of pooling underneath. Glaze while warm so the coating sets thin, glossy and crack-free.",
];

// ---------------------------------------------------------------------------
// Self-checks: the recipe must be internally consistent before it is printed.
// ---------------------------------------------------------------------------

function fail(message: string): never {
  throw new Error("RECIPE CHECK FAILED: " + message);
}

// Frying must stay inside the safe band: below 170 C the donut drinks oil,
// above 185 C the crust browns while the centre stays raw.
const FRY_MIN_C = 175;
const FRY_MAX_C = 180;
const SAFE_MIN_C = 170;
const SAFE_MAX_C = 185;

function check(): void {
  const flour = ingredients.find((i) => i.name.startsWith("High-protein"));
  if (!flour || flour.grams !== FLOUR_GRAMS) fail("flour must be exactly 1000 g");

  for (const ing of ingredients) {
    const expected = Math.round(((ing.grams / FLOUR_GRAMS) * 100) * 10) / 10;
    if (expected !== ing.bakersPct) {
      fail(`${ing.name}: ${ing.grams} g is ${expected}%, not ${ing.bakersPct}%`);
    }
  }

  const total = ingredients.reduce((sum, i) => sum + i.grams, 0);
  if (total !== 1736) fail(`dough weight should be 1736 g, got ${total} g`);

  // Yield: 24 donuts x 72 g = 1728 g, inside the 1736 g of dough.
  if (24 * 72 > total) fail("yield of 24 x 72 g does not fit the dough weight");

  // Frying window must stay inside the safe band.
  if (FRY_MIN_C < SAFE_MIN_C || FRY_MAX_C > SAFE_MAX_C) {
    fail(`fry band ${FRY_MIN_C}-${FRY_MAX_C} C is outside the safe ${SAFE_MIN_C}-${SAFE_MAX_C} C band`);
  }
  const fryStep = steps.find((s) => s.phase.startsWith("7."));
  if (!fryStep || !fryStep.temp.includes(`${FRY_MIN_C}-${FRY_MAX_C}`)) {
    fail("frying step must state the 175-180 C oil temperature");
  }
}

// ---------------------------------------------------------------------------
// Print
// ---------------------------------------------------------------------------

function line(char: string, width: number): string {
  return char.repeat(width);
}

function printRecipe(): void {
  const W = 72;
  console.log(line("=", W));
  console.log("DONUT DUEL — THE 1 KG HIGH-PROTEIN RECIPE");
  console.log("24 cloud-soft donuts from exactly 1 kg of high-protein flour");
  console.log(line("=", W));
  console.log("");
  console.log("Yield: 24 donuts (72 g each)  |  Active time: ~45 min  |  Total: ~3 hours");
  console.log("Equipment: large bowl, kitchen scale, thermometer, heavy pot, wire rack,");
  console.log("             parchment paper, 2.5 cm round cutter (or piping tip).");
  console.log("");
  console.log("INGREDIENTS (baker's % of the 1000 g flour)");
  console.log(line("-", W));
  for (const ing of ingredients) {
    const pct = ing.bakersPct.toFixed(1).padStart(5) + "%";
    console.log(`  ${ing.grams.toString().padStart(5)} g  ${pct}  ${ing.name}`);
    console.log(`           ${ing.note}`);
  }
  console.log(line("-", W));
  console.log("  Total dough: 1736 g  ->  24 x 72 g = 1728 g (+ 8 g trimmings)");
  console.log("");
  console.log("METHOD");
  console.log(line("-", W));
  for (const step of steps) {
    console.log(`${step.phase} — ${step.title}  [${step.minutes} | ${step.temp}]`);
    console.log(`  ${step.detail}`);
    console.log("");
  }
  console.log("TOPPINGS & GLAZES (pick two — or make both)");
  console.log(line("-", W));
  for (const glaze of glazes) {
    console.log(glaze.name);
    for (const item of glaze.ingredients) console.log(`  - ${item}`);
    console.log(`  ${glaze.method}`);
    console.log("");
  }
  console.log("THREE FAIL-PROOF TIPS");
  console.log(line("-", W));
  for (const tip of tips) console.log(`  ${tip}\n`);
  console.log("STORAGE");
  console.log(line("-", W));
  console.log("  Best the day they are fried. Keep glazed donuts airtight at room");
  console.log("  temperature for up to 24 hours. Freeze unglazed donuts up to 1 month;");
  console.log("  thaw 1 hour at room temperature, warm 5 minutes at 160 C, then glaze.");
  console.log("");
  console.log(line("=", W));
}

check();
printRecipe();
console.log("All recipe checks passed: flour 1000 g, percentages exact, yield fits.");
