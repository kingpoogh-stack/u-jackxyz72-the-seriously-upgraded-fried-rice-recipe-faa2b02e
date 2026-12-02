import * as fs from 'node:fs';
import * as path from 'node:path';

const recipe = `The secret upgrade is rendering smoky bacon fat to crisp the rice grains until nutty. Ingredients: 3 cups cold day-old cooked rice, 3 strips diced bacon, 2 beaten eggs, 2 chopped scallions (whites/greens separate), 3 minced garlic cloves, 1 cup diced carrots and peas. Sauce: 1.5 tbsp soy sauce, 1 tsp fish sauce, 1 tsp oyster sauce, 0.5 tsp sesame oil, pinch of sugar. Heat wok over high. Cook bacon until crisp (4 mins); remove, leaving 2 tbsp fat. Flash-fry eggs in hot fat (30 secs). Add garlic and scallion whites (30 secs), then carrots and peas (2 mins). Add rice, pressing flat to sear until grains dance and brown (3 mins). Drizzle sauce down hot rim. Toss in bacon, scallion greens, 1/4 tsp white pepper. 
Variations: 1. Swap bacon for diced Chinese sausage. 2. Add 1 tbsp fermented black beans with garlic. 
Tips: 1. Always use cold day-old dry rice. 2. Cook on high heat so steam escapes instantly. 3. Never crowd the pan; cook in batches if needed.`;

const outputDir = '/output';
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const outputPath = path.join(outputDir, 'entry.txt');
fs.writeFileSync(outputPath, recipe, 'utf-8');

console.log(`Character count: ${recipe.length}`);
console.log(recipe);
