// One Perfect Dish — Soto Ayam Lamongan, golden turmeric chicken soup.
// Writes the recipe text to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `SOTO AYAM LAMONGAN — Golden Turmeric Chicken Soup
For 4 bowls. A clear golden broth, fragrant with turmeric and lemongrass, poured steaming over shredded chicken, rice vermicelli and cabbage, finished with koya, the savoury crunch that makes it famous.

Ingredients: 500 g chicken, bone-in; 1.5 L water; 2 stalks lemongrass, white part only, bruised; 3 kaffir lime leaves; 3 cm turmeric; 4 cloves garlic; 5 shallots; 1 tsp ground coriander; 100 g vermicelli, soaked; 100 g shredded cabbage; 2 boiled eggs; koya (pounded shrimp crackers with garlic).

1. Simmer the chicken gently with lemongrass and lime leaves 30 min, skimming the foam; lift out, shred the meat, keep the broth.
2. Blend turmeric, garlic, shallots and coriander; fry 3 min until fragrant, then stir into the broth and simmer 10 min. Season with salt and a pinch of sugar.
3. Divide vermicelli, cabbage, chicken and egg between bowls. Ladle over the golden broth.
Serve hot with koya, spring onion, celery, fried shallots, lime and sambal.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
console.log(`\n[chars: ${recipe.length}]`);
