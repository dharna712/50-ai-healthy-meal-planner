// Sample meal library. Used by: Explore Meals page and the clearly-labelled Demo Mode.
// Nutrition numbers are approximate estimates for one serving. Costs are approximate, in Indian Rupees.
const i = (name, quantity, unit, category) => ({ name, quantity, unit, category });

// diet: vegan < vegetarian < eggetarian < non-vegetarian ; pescatarian = vegetarian + egg + fish
// types: which meal slots this dish suits.
export const MEALS = [
  // ---------- Breakfast ----------
  { id: 'poha', name: 'Vegetable Poha', description: 'Light flattened rice with peas, onion, curry leaves and a squeeze of lemon.', image: 'poha', diet: 'vegan', cuisine: 'indian', types: ['breakfast'], tags: ['Indian Healthy Meals'], calories: 320, protein: 7, carbs: 58, fat: 7, prepTime: 15, portion: '1 plate (250 g)', cost: 30,
    ingredients: [i('Poha (flattened rice)', 60, 'g', 'grains'), i('Onion', 1, 'pc', 'vegetables'), i('Green peas', 40, 'g', 'vegetables'), i('Lemon', 0.5, 'pc', 'fruits'), i('Mustard seeds', 1, 'tsp', 'spices'), i('Turmeric', 0.25, 'tsp', 'spices'), i('Curry leaves', 6, 'pc', 'spices'), i('Vegetable oil', 1, 'tsp', 'other')],
    instructions: ['Rinse poha and drain for 5 minutes.', 'Heat oil, add mustard seeds and curry leaves.', 'Sauté onion and peas for 3 minutes, add turmeric.', 'Fold in poha and salt, cook 2 minutes. Finish with lemon.'] },
  { id: 'oats-banana', name: 'Banana Cinnamon Oats', description: 'Creamy oats cooked with banana and cinnamon — filling and naturally sweet.', image: 'oats', diet: 'vegetarian', cuisine: 'continental', types: ['breakfast'], tags: [], calories: 360, protein: 12, carbs: 62, fat: 8, prepTime: 10, portion: '1 bowl (300 g)', cost: 35,
    ingredients: [i('Rolled oats', 50, 'g', 'grains'), i('Milk', 200, 'ml', 'dairy'), i('Banana', 1, 'pc', 'fruits'), i('Cinnamon', 0.5, 'tsp', 'spices'), i('Chia seeds', 1, 'tsp', 'other')],
    instructions: ['Simmer oats in milk for 5 minutes, stirring.', 'Mash half the banana into the oats.', 'Top with sliced banana, cinnamon and chia seeds.'] },
  { id: 'moong-chilla', name: 'Moong Dal Chilla', description: 'Protein-rich savoury lentil pancakes with fresh mint chutney.', image: 'chilla', diet: 'vegan', cuisine: 'indian', types: ['breakfast', 'dinner'], tags: ['High Protein', 'Indian Healthy Meals'], calories: 340, protein: 19, carbs: 46, fat: 8, prepTime: 25, portion: '3 chillas', cost: 40,
    ingredients: [i('Moong dal (split yellow)', 70, 'g', 'protein'), i('Onion', 0.5, 'pc', 'vegetables'), i('Tomato', 0.5, 'pc', 'vegetables'), i('Green chilli', 1, 'pc', 'vegetables'), i('Ginger', 5, 'g', 'spices'), i('Mint leaves', 10, 'g', 'vegetables'), i('Vegetable oil', 2, 'tsp', 'other')],
    instructions: ['Soak dal 3–4 hours, then blend with ginger and chilli.', 'Stir in chopped onion and tomato, season with salt.', 'Spread thin on a hot pan with a little oil, cook both sides.', 'Serve with blended mint chutney.'] },
  { id: 'egg-toast', name: 'Masala Egg Bhurji Toast', description: 'Spiced scrambled eggs with tomato and onion on wholegrain toast.', image: 'eggs', diet: 'eggetarian', cuisine: 'indian', types: ['breakfast'], tags: ['High Protein'], calories: 380, protein: 22, carbs: 32, fat: 17, prepTime: 12, portion: '2 eggs + 2 slices', cost: 45,
    ingredients: [i('Eggs', 2, 'pc', 'protein'), i('Wholegrain bread', 2, 'slice', 'grains'), i('Tomato', 0.5, 'pc', 'vegetables'), i('Onion', 0.5, 'pc', 'vegetables'), i('Turmeric', 0.25, 'tsp', 'spices'), i('Vegetable oil', 1, 'tsp', 'other')],
    instructions: ['Sauté onion and tomato for 3 minutes.', 'Add beaten eggs, turmeric and salt; scramble softly.', 'Serve on toasted bread.'] },
  { id: 'avocado-toast', name: 'Avocado Chickpea Toast', description: 'Smashed avocado and chickpeas on sourdough with lemon and chilli flakes.', image: 'avocado', diet: 'vegan', cuisine: 'continental', types: ['breakfast'], tags: [], calories: 390, protein: 13, carbs: 44, fat: 18, prepTime: 10, portion: '2 slices', cost: 90,
    ingredients: [i('Sourdough bread', 2, 'slice', 'grains'), i('Avocado', 0.5, 'pc', 'fruits'), i('Chickpeas (boiled)', 60, 'g', 'protein'), i('Lemon', 0.5, 'pc', 'fruits'), i('Chilli flakes', 0.25, 'tsp', 'spices')],
    instructions: ['Toast the bread.', 'Mash avocado and chickpeas with lemon and salt.', 'Spread on toast and sprinkle chilli flakes.'] },
  { id: 'greek-parfait', name: 'Greek Yogurt Fruit Parfait', description: 'Thick yogurt layered with seasonal fruit and toasted oats.', image: 'parfait', diet: 'vegetarian', cuisine: 'mediterranean', types: ['breakfast', 'snack'], tags: ['High Protein'], calories: 280, protein: 17, carbs: 36, fat: 7, prepTime: 5, portion: '1 glass (250 g)', cost: 70,
    ingredients: [i('Greek yogurt (hung curd)', 150, 'g', 'dairy'), i('Seasonal fruit', 80, 'g', 'fruits'), i('Rolled oats', 20, 'g', 'grains'), i('Honey', 1, 'tsp', 'other')],
    instructions: ['Toast oats in a dry pan for 2 minutes.', 'Layer yogurt, fruit and oats in a glass.', 'Drizzle with honey.'] },
  { id: 'idli-sambar', name: 'Idli with Sambar', description: 'Steamed rice-lentil cakes with vegetable lentil sambar.', image: 'idli', diet: 'vegan', cuisine: 'indian', types: ['breakfast'], tags: ['Indian Healthy Meals'], calories: 350, protein: 13, carbs: 66, fat: 4, prepTime: 30, portion: '3 idlis + 1 bowl sambar', cost: 40,
    ingredients: [i('Idli batter', 200, 'g', 'grains'), i('Toor dal', 30, 'g', 'protein'), i('Mixed vegetables (drumstick, carrot)', 80, 'g', 'vegetables'), i('Sambar powder', 1, 'tsp', 'spices'), i('Tamarind', 5, 'g', 'spices')],
    instructions: ['Steam idli batter in moulds for 10–12 minutes.', 'Pressure cook dal; cook vegetables with tamarind and sambar powder.', 'Combine and simmer 5 minutes. Serve hot.'] },
  { id: 'smoothie', name: 'Green Power Smoothie', description: 'Spinach, banana, oats and flax blended into a refreshing drink.', image: 'smoothie', diet: 'vegan', cuisine: 'continental', types: ['breakfast', 'snack'], tags: [], calories: 260, protein: 9, carbs: 44, fat: 6, prepTime: 5, portion: '1 large glass', cost: 45,
    ingredients: [i('Spinach', 30, 'g', 'vegetables'), i('Banana', 1, 'pc', 'fruits'), i('Rolled oats', 20, 'g', 'grains'), i('Flax seeds', 1, 'tbsp', 'other'), i('Soy milk', 200, 'ml', 'dairy')],
    instructions: ['Add everything to a blender.', 'Blend until smooth; add water to adjust thickness.'] },

  // ---------- Snacks ----------
  { id: 'sprouts-chaat', name: 'Sprouts Chaat', description: 'Tangy sprouted moong with cucumber, tomato and chaat masala.', image: 'chaat', diet: 'vegan', cuisine: 'indian', types: ['snack'], tags: ['High Protein', 'Indian Healthy Meals'], calories: 180, protein: 11, carbs: 28, fat: 2, prepTime: 10, portion: '1 bowl (150 g)', cost: 25,
    ingredients: [i('Moong sprouts', 100, 'g', 'protein'), i('Cucumber', 0.5, 'pc', 'vegetables'), i('Tomato', 0.5, 'pc', 'vegetables'), i('Lemon', 0.5, 'pc', 'fruits'), i('Chaat masala', 0.5, 'tsp', 'spices')],
    instructions: ['Steam sprouts for 5 minutes (optional).', 'Mix with chopped vegetables, lemon and chaat masala.'] },
  { id: 'roasted-chana', name: 'Roasted Chana & Fruit', description: 'Crunchy roasted chickpeas with a seasonal fruit.', image: 'fruit', diet: 'vegan', cuisine: 'indian', types: ['snack'], tags: [], calories: 190, protein: 8, carbs: 32, fat: 3, prepTime: 2, portion: '30 g chana + 1 fruit', cost: 20,
    ingredients: [i('Roasted chana', 30, 'g', 'protein'), i('Apple or guava', 1, 'pc', 'fruits')],
    instructions: ['Portion the chana into a small bowl.', 'Slice the fruit and enjoy together.'] },
  { id: 'makhana', name: 'Spiced Roasted Makhana', description: 'Fox nuts roasted with a little oil, turmeric and black pepper.', image: 'makhana', diet: 'vegan', cuisine: 'indian', types: ['snack'], tags: ['Indian Healthy Meals'], calories: 150, protein: 5, carbs: 24, fat: 4, prepTime: 8, portion: '1 cup (30 g)', cost: 35,
    ingredients: [i('Makhana (lotus seeds)', 30, 'g', 'other'), i('Vegetable oil', 1, 'tsp', 'other'), i('Black pepper', 0.25, 'tsp', 'spices'), i('Turmeric', 0.25, 'tsp', 'spices')],
    instructions: ['Roast makhana in oil on low heat for 6 minutes.', 'Toss with spices and salt.'] },
  { id: 'hummus-veg', name: 'Hummus with Veggie Sticks', description: 'Homemade chickpea hummus with carrot and cucumber sticks.', image: 'hummus', diet: 'vegan', cuisine: 'mediterranean', types: ['snack'], tags: [], calories: 210, protein: 8, carbs: 22, fat: 10, prepTime: 10, portion: '4 tbsp hummus + veggies', cost: 50,
    ingredients: [i('Chickpeas (boiled)', 80, 'g', 'protein'), i('Tahini', 1, 'tbsp', 'other'), i('Lemon', 0.5, 'pc', 'fruits'), i('Garlic', 1, 'clove', 'vegetables'), i('Carrot', 1, 'pc', 'vegetables'), i('Cucumber', 0.5, 'pc', 'vegetables')],
    instructions: ['Blend chickpeas, tahini, lemon, garlic and a splash of water.', 'Cut vegetables into sticks and serve.'] },
  { id: 'boiled-eggs', name: 'Boiled Eggs with Pepper', description: 'Two hard-boiled eggs — a portable, protein-rich snack.', image: 'boiledeggs', diet: 'eggetarian', cuisine: 'mixed', types: ['snack'], tags: ['High Protein'], calories: 155, protein: 13, carbs: 1, fat: 11, prepTime: 12, portion: '2 eggs', cost: 16,
    ingredients: [i('Eggs', 2, 'pc', 'protein'), i('Black pepper', 0.25, 'tsp', 'spices')],
    instructions: ['Boil eggs for 10 minutes.', 'Cool, peel and season with salt and pepper.'] },
  { id: 'buttermilk', name: 'Masala Chaas & Cucumber', description: 'Cooling spiced buttermilk with crisp cucumber slices.', image: 'buttermilk', diet: 'vegetarian', cuisine: 'indian', types: ['snack'], tags: ['Indian Healthy Meals'], calories: 110, protein: 6, carbs: 12, fat: 4, prepTime: 5, portion: '1 glass + ½ cucumber', cost: 20,
    ingredients: [i('Curd', 100, 'g', 'dairy'), i('Cucumber', 0.5, 'pc', 'vegetables'), i('Roasted cumin powder', 0.5, 'tsp', 'spices'), i('Mint leaves', 5, 'g', 'vegetables')],
    instructions: ['Whisk curd with 1 cup water, cumin, mint and salt.', 'Serve chilled with cucumber slices.'] },

  // ---------- Lunch / Dinner ----------
  { id: 'rajma-rice', name: 'Rajma Brown Rice Bowl', description: 'Slow-cooked kidney beans in tomato gravy with brown rice and salad.', image: 'rajma', diet: 'vegan', cuisine: 'indian', types: ['lunch', 'dinner'], tags: ['High Protein', 'Indian Healthy Meals'], calories: 520, protein: 20, carbs: 88, fat: 9, prepTime: 40, portion: '1 bowl rajma + 1 cup rice', cost: 55,
    ingredients: [i('Rajma (kidney beans)', 70, 'g', 'protein'), i('Brown rice', 70, 'g', 'grains'), i('Onion', 1, 'pc', 'vegetables'), i('Tomato', 2, 'pc', 'vegetables'), i('Ginger-garlic paste', 1, 'tsp', 'spices'), i('Garam masala', 0.5, 'tsp', 'spices'), i('Vegetable oil', 2, 'tsp', 'other')],
    instructions: ['Soak rajma overnight and pressure cook until soft.', 'Cook rice separately.', 'Sauté onion, ginger-garlic, tomato and spices into a masala.', 'Add rajma with water and simmer 15 minutes.'] },
  { id: 'dal-roti', name: 'Dal Tadka, Roti & Sabzi', description: 'Comforting yellow dal, two wholewheat rotis and stir-fried seasonal vegetables.', image: 'dal', diet: 'vegan', cuisine: 'indian', types: ['lunch', 'dinner'], tags: ['Indian Healthy Meals'], calories: 540, protein: 21, carbs: 84, fat: 12, prepTime: 35, portion: '1 bowl dal + 2 rotis + 1 cup sabzi', cost: 50,
    ingredients: [i('Toor dal', 60, 'g', 'protein'), i('Wholewheat atta', 70, 'g', 'grains'), i('Mixed seasonal vegetables', 150, 'g', 'vegetables'), i('Tomato', 1, 'pc', 'vegetables'), i('Cumin seeds', 1, 'tsp', 'spices'), i('Turmeric', 0.25, 'tsp', 'spices'), i('Vegetable oil', 2, 'tsp', 'other')],
    instructions: ['Pressure cook dal with turmeric and tomato.', 'Temper cumin in oil and pour over the dal.', 'Stir-fry vegetables with salt and spices.', 'Knead atta, roll and cook rotis on a hot tawa.'] },
  { id: 'paneer-bowl', name: 'Paneer Tikka Quinoa Bowl', description: 'Grilled spiced paneer with quinoa, peppers and mint yogurt.', image: 'paneer', diet: 'vegetarian', cuisine: 'indian', types: ['lunch', 'dinner'], tags: ['High Protein', 'Indian Healthy Meals'], calories: 560, protein: 30, carbs: 46, fat: 27, prepTime: 30, portion: '1 bowl (400 g)', cost: 120,
    ingredients: [i('Paneer', 100, 'g', 'dairy'), i('Quinoa', 50, 'g', 'grains'), i('Bell peppers', 100, 'g', 'vegetables'), i('Curd', 50, 'g', 'dairy'), i('Tikka masala', 1, 'tsp', 'spices'), i('Mint leaves', 5, 'g', 'vegetables')],
    instructions: ['Marinate paneer cubes in curd and tikka masala for 15 minutes.', 'Cook quinoa in 2x water for 12 minutes.', 'Grill paneer and peppers in a pan until charred.', 'Serve over quinoa with mint yogurt.'] },
  { id: 'chicken-curry', name: 'Home-style Chicken Curry & Rice', description: 'Lean chicken in a light onion-tomato gravy with steamed rice.', image: 'chickencurry', diet: 'non-vegetarian', cuisine: 'indian', types: ['lunch', 'dinner'], tags: ['High Protein', 'Indian Healthy Meals'], calories: 590, protein: 38, carbs: 62, fat: 18, prepTime: 40, portion: '150 g chicken + 1 cup rice', cost: 130,
    ingredients: [i('Chicken breast', 150, 'g', 'protein'), i('Rice', 70, 'g', 'grains'), i('Onion', 1, 'pc', 'vegetables'), i('Tomato', 1, 'pc', 'vegetables'), i('Ginger-garlic paste', 1, 'tsp', 'spices'), i('Garam masala', 0.5, 'tsp', 'spices'), i('Vegetable oil', 2, 'tsp', 'other')],
    instructions: ['Sauté onion until golden, add ginger-garlic and tomato.', 'Add chicken pieces and spices; sear 5 minutes.', 'Add water, cover and simmer 20 minutes.', 'Serve with rice and a cucumber salad.'] },
  { id: 'grilled-chicken-salad', name: 'Grilled Chicken Salad', description: 'Herb-grilled chicken over greens and cherry tomatoes with lemon dressing.', image: 'chickensalad', diet: 'non-vegetarian', cuisine: 'continental', types: ['lunch', 'dinner'], tags: ['High Protein'], calories: 430, protein: 40, carbs: 16, fat: 22, prepTime: 25, portion: '1 large plate', cost: 150,
    ingredients: [i('Chicken breast', 150, 'g', 'protein'), i('Lettuce or mixed greens', 80, 'g', 'vegetables'), i('Cherry tomatoes', 80, 'g', 'vegetables'), i('Olive oil', 1, 'tbsp', 'other'), i('Lemon', 0.5, 'pc', 'fruits'), i('Dried herbs', 1, 'tsp', 'spices')],
    instructions: ['Season chicken with herbs, salt and pepper.', 'Grill 6 minutes per side and slice.', 'Toss greens with olive oil and lemon; top with chicken.'] },
  { id: 'salmon', name: 'Lemon Herb Fish with Veggies', description: 'Pan-seared fish fillet with roasted broccoli and herbed potatoes.', image: 'salmon', diet: 'pescatarian', cuisine: 'continental', types: ['lunch', 'dinner'], tags: ['High Protein'], calories: 500, protein: 36, carbs: 34, fat: 23, prepTime: 30, portion: '150 g fish + sides', cost: 220,
    ingredients: [i('Fish fillet (salmon or basa)', 150, 'g', 'protein'), i('Potato', 1, 'pc', 'vegetables'), i('Broccoli', 100, 'g', 'vegetables'), i('Olive oil', 1, 'tbsp', 'other'), i('Lemon', 0.5, 'pc', 'fruits'), i('Dried herbs', 1, 'tsp', 'spices')],
    instructions: ['Roast cubed potato and broccoli at 200°C for 20 minutes.', 'Season fish with herbs, salt and lemon.', 'Pan-sear fish 3–4 minutes per side.'] },
  { id: 'fish-curry', name: 'Coastal Fish Curry & Rice', description: 'Light coconut-tamarind fish curry inspired by Konkan home cooking.', image: 'fishcurry', diet: 'pescatarian', cuisine: 'indian', types: ['lunch', 'dinner'], tags: ['High Protein', 'Indian Healthy Meals'], calories: 560, protein: 32, carbs: 60, fat: 20, prepTime: 35, portion: '150 g fish + 1 cup rice', cost: 170,
    ingredients: [i('Fish (rohu or mackerel)', 150, 'g', 'protein'), i('Rice', 70, 'g', 'grains'), i('Coconut milk', 60, 'ml', 'other'), i('Tamarind', 5, 'g', 'spices'), i('Onion', 1, 'pc', 'vegetables'), i('Red chilli powder', 1, 'tsp', 'spices')],
    instructions: ['Sauté onion with spices.', 'Add tamarind water and coconut milk; simmer 5 minutes.', 'Add fish and cook gently for 8 minutes.', 'Serve with rice.'] },
  { id: 'veg-pulao', name: 'Vegetable Pulao & Raita', description: 'Fragrant rice cooked with vegetables and whole spices, with cucumber raita.', image: 'pulao', diet: 'vegetarian', cuisine: 'indian', types: ['lunch', 'dinner'], tags: ['Indian Healthy Meals'], calories: 480, protein: 13, carbs: 80, fat: 11, prepTime: 30, portion: '1.5 cups pulao + raita', cost: 45,
    ingredients: [i('Basmati rice', 75, 'g', 'grains'), i('Mixed vegetables (carrot, beans, peas)', 120, 'g', 'vegetables'), i('Curd', 100, 'g', 'dairy'), i('Cucumber', 0.5, 'pc', 'vegetables'), i('Whole spices (bay leaf, clove)', 1, 'tsp', 'spices'), i('Vegetable oil', 2, 'tsp', 'other')],
    instructions: ['Sauté whole spices and vegetables in oil.', 'Add washed rice and 1.75x water; cook covered until done.', 'Mix curd with grated cucumber and salt for raita.'] },
  { id: 'tofu-stirfry', name: 'Tofu Veggie Stir-fry Noodles', description: 'Crispy tofu and crunchy vegetables tossed with rice noodles and ginger-soy sauce.', image: 'stirfry', diet: 'vegan', cuisine: 'asian', types: ['lunch', 'dinner'], tags: ['High Protein'], calories: 510, protein: 24, carbs: 66, fat: 16, prepTime: 25, portion: '1 large bowl', cost: 110,
    ingredients: [i('Tofu', 120, 'g', 'protein'), i('Rice noodles', 70, 'g', 'grains'), i('Bell peppers', 80, 'g', 'vegetables'), i('Cabbage', 80, 'g', 'vegetables'), i('Soy sauce', 1, 'tbsp', 'other'), i('Ginger', 5, 'g', 'spices'), i('Vegetable oil', 2, 'tsp', 'other')],
    instructions: ['Cook noodles as per the pack and drain.', 'Pan-fry tofu cubes until golden.', 'Stir-fry vegetables and ginger on high heat for 3 minutes.', 'Toss everything with soy sauce.'] },
  { id: 'chicken-fried-rice', name: 'Egg & Chicken Fried Rice', description: 'Wok-tossed brown rice with chicken, egg and plenty of vegetables.', image: 'friedrice', diet: 'non-vegetarian', cuisine: 'asian', types: ['lunch', 'dinner'], tags: ['High Protein'], calories: 560, protein: 35, carbs: 62, fat: 17, prepTime: 25, portion: '1 large plate', cost: 120,
    ingredients: [i('Cooked brown rice', 180, 'g', 'grains'), i('Chicken breast', 100, 'g', 'protein'), i('Eggs', 1, 'pc', 'protein'), i('Mixed vegetables (carrot, beans, peas)', 100, 'g', 'vegetables'), i('Soy sauce', 1, 'tbsp', 'other'), i('Spring onion', 2, 'pc', 'vegetables')],
    instructions: ['Stir-fry diced chicken until cooked.', 'Push aside and scramble the egg.', 'Add vegetables, then rice and soy sauce; toss on high heat.'] },
  { id: 'buddha-bowl', name: 'Mediterranean Chickpea Millet Bowl', description: 'Spiced chickpeas, foxtail millet, cucumber, tomato and a tahini drizzle.', image: 'buddha', diet: 'vegan', cuisine: 'mediterranean', types: ['lunch', 'dinner'], tags: ['High Protein'], calories: 520, protein: 20, carbs: 70, fat: 18, prepTime: 25, portion: '1 bowl (400 g)', cost: 90,
    ingredients: [i('Chickpeas (boiled)', 120, 'g', 'protein'), i('Foxtail millet', 60, 'g', 'grains'), i('Cucumber', 0.5, 'pc', 'vegetables'), i('Tomato', 1, 'pc', 'vegetables'), i('Tahini', 1, 'tbsp', 'other'), i('Paprika', 0.5, 'tsp', 'spices'), i('Olive oil', 1, 'tsp', 'other')],
    instructions: ['Cook millet in 2.5x water for 15 minutes.', 'Roast chickpeas with paprika and oil.', 'Assemble with chopped vegetables; drizzle tahini thinned with lemon.'] },
  { id: 'lentil-soup', name: 'Lentil Vegetable Soup & Toast', description: 'Hearty red lentil soup with carrots and spinach, served with toast.', image: 'soup', diet: 'vegan', cuisine: 'continental', types: ['dinner', 'lunch'], tags: [], calories: 430, protein: 21, carbs: 66, fat: 8, prepTime: 30, portion: '1 large bowl + 1 slice', cost: 45,
    ingredients: [i('Masoor dal (red lentils)', 60, 'g', 'protein'), i('Carrot', 1, 'pc', 'vegetables'), i('Spinach', 50, 'g', 'vegetables'), i('Onion', 0.5, 'pc', 'vegetables'), i('Garlic', 2, 'clove', 'vegetables'), i('Wholegrain bread', 1, 'slice', 'grains'), i('Cumin powder', 0.5, 'tsp', 'spices')],
    instructions: ['Sauté onion, garlic and carrot.', 'Add lentils, cumin and 3 cups water; simmer 20 minutes.', 'Stir in spinach, blend partly and serve with toast.'] },
  { id: 'khichdi', name: 'Moong Dal Khichdi & Curd', description: 'One-pot rice and lentil comfort meal with vegetables.', image: 'khichdi', diet: 'vegetarian', cuisine: 'indian', types: ['dinner', 'lunch'], tags: ['Indian Healthy Meals'], calories: 470, protein: 18, carbs: 76, fat: 10, prepTime: 25, portion: '1.5 cups + ½ cup curd', cost: 35,
    ingredients: [i('Rice', 40, 'g', 'grains'), i('Moong dal (split yellow)', 40, 'g', 'protein'), i('Mixed vegetables (carrot, beans, peas)', 100, 'g', 'vegetables'), i('Curd', 100, 'g', 'dairy'), i('Cumin seeds', 1, 'tsp', 'spices'), i('Turmeric', 0.25, 'tsp', 'spices')],
    instructions: ['Wash rice and dal together.', 'Temper cumin, add vegetables, rice, dal, turmeric and 4 cups water.', 'Pressure cook for 3 whistles. Serve with curd.'] },
  { id: 'veg-wrap', name: 'Veggie Hummus Wrap', description: 'Wholewheat wrap stuffed with chickpea mash, crunchy salad and peppers.', image: 'wrap', diet: 'vegan', cuisine: 'mediterranean', types: ['lunch'], tags: [], calories: 450, protein: 15, carbs: 62, fat: 16, prepTime: 15, portion: '1 large wrap', cost: 70,
    ingredients: [i('Wholewheat tortilla', 1, 'pc', 'grains'), i('Chickpeas (boiled)', 60, 'g', 'protein'), i('Tahini', 1, 'tsp', 'other'), i('Lettuce or mixed greens', 40, 'g', 'vegetables'), i('Bell peppers', 60, 'g', 'vegetables'), i('Carrot', 0.5, 'pc', 'vegetables')],
    instructions: ['Mash chickpeas with tahini, lemon and salt.', 'Warm the tortilla and spread the mash.', 'Add sliced vegetables, roll tightly and cut in half.'] },
  { id: 'egg-curry', name: 'Egg Curry with Jowar Roti', description: 'Boiled eggs in a light tomato-onion curry with millet rotis.', image: 'eggcurry', diet: 'eggetarian', cuisine: 'indian', types: ['lunch', 'dinner'], tags: ['High Protein', 'Indian Healthy Meals'], calories: 520, protein: 24, carbs: 58, fat: 21, prepTime: 30, portion: '2 eggs + 2 rotis', cost: 60,
    ingredients: [i('Eggs', 2, 'pc', 'protein'), i('Jowar flour', 70, 'g', 'grains'), i('Onion', 1, 'pc', 'vegetables'), i('Tomato', 1, 'pc', 'vegetables'), i('Garam masala', 0.5, 'tsp', 'spices'), i('Vegetable oil', 2, 'tsp', 'other')],
    instructions: ['Boil and peel eggs; score them lightly.', 'Cook onion-tomato masala with spices, add water and eggs; simmer 8 minutes.', 'Make jowar rotis from a warm-water dough.'] },
  { id: 'veg-pasta', name: 'Whole-wheat Veggie Pasta', description: 'Tomato-herb pasta loaded with zucchini, spinach and white beans.', image: 'pasta', diet: 'vegan', cuisine: 'continental', types: ['lunch', 'dinner'], tags: [], calories: 520, protein: 19, carbs: 86, fat: 11, prepTime: 25, portion: '1 large plate', cost: 95,
    ingredients: [i('Whole-wheat pasta', 80, 'g', 'grains'), i('Tomato', 2, 'pc', 'vegetables'), i('Zucchini', 80, 'g', 'vegetables'), i('Spinach', 40, 'g', 'vegetables'), i('White beans (boiled)', 60, 'g', 'protein'), i('Olive oil', 1, 'tsp', 'other'), i('Dried herbs', 1, 'tsp', 'spices')],
    instructions: ['Boil pasta until al dente.', 'Cook tomatoes with garlic, herbs and olive oil into a sauce.', 'Add zucchini, beans and spinach; toss with the pasta.'] },
  { id: 'soya-masala', name: 'Soya Chunk Masala & Brown Rice', description: 'Budget-friendly, high-protein soya chunks in masala with brown rice.', image: 'soya', diet: 'vegan', cuisine: 'indian', types: ['lunch', 'dinner'], tags: ['High Protein', 'Indian Healthy Meals'], calories: 500, protein: 32, carbs: 66, fat: 10, prepTime: 30, portion: '1 bowl + 1 cup rice', cost: 45,
    ingredients: [i('Soya chunks', 50, 'g', 'protein'), i('Brown rice', 60, 'g', 'grains'), i('Onion', 1, 'pc', 'vegetables'), i('Tomato', 1, 'pc', 'vegetables'), i('Garam masala', 0.5, 'tsp', 'spices'), i('Vegetable oil', 2, 'tsp', 'other')],
    instructions: ['Boil soya chunks for 5 minutes and squeeze out the water.', 'Cook onion-tomato masala, add soya and simmer 10 minutes.', 'Serve with cooked brown rice.'] },
];

export const EXPLORE_CATEGORIES = ['All', 'High Protein', 'Low Budget', 'Vegetarian', 'Vegan', 'Indian Healthy Meals', 'Quick Meals', 'Breakfast', 'Lunch', 'Dinner', 'Healthy Snacks'];

export const DIET_LABEL = { vegan: 'Vegan', vegetarian: 'Vegetarian', eggetarian: 'Eggetarian', pescatarian: 'Pescatarian', 'non-vegetarian': 'Non-veg' };

const DIET_ALLOWS = {
  vegan: ['vegan'],
  vegetarian: ['vegan', 'vegetarian'],
  eggetarian: ['vegan', 'vegetarian', 'eggetarian'],
  pescatarian: ['vegan', 'vegetarian', 'eggetarian', 'pescatarian'],
  'non-vegetarian': ['vegan', 'vegetarian', 'eggetarian', 'pescatarian', 'non-vegetarian'],
};
export const dietAllows = (userDiet, mealDiet) => (DIET_ALLOWS[userDiet] || DIET_ALLOWS['non-vegetarian']).includes(mealDiet);

/** Category membership used by the Explore page filters. */
export function inCategory(meal, cat) {
  switch (cat) {
    case 'All': return true;
    case 'Vegetarian': return meal.diet === 'vegetarian' || meal.diet === 'vegan';
    case 'Vegan': return meal.diet === 'vegan';
    case 'Breakfast': return meal.types.includes('breakfast');
    case 'Lunch': return meal.types.includes('lunch');
    case 'Dinner': return meal.types.includes('dinner');
    case 'Healthy Snacks': return meal.types.includes('snack');
    case 'High Protein': return meal.protein >= 18 || meal.tags.includes('High Protein');
    case 'Low Budget': return meal.cost <= 50;
    case 'Quick Meals': return meal.prepTime <= 15;
    default: return meal.tags.includes(cat);
  }
}
