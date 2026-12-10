// Shared by the Netlify Functions (server) and the React app (browser).
// Validates and cleans a meal plan so the UI never renders broken data.

export const SLOTS_BY_COUNT = {
  3: ['breakfast', 'lunch', 'dinner'],
  4: ['breakfast', 'lunch', 'eveningSnack', 'dinner'],
  5: ['breakfast', 'morningSnack', 'lunch', 'eveningSnack', 'dinner'],
};
export const SLOT_LABELS = {
  breakfast: 'Breakfast', morningSnack: 'Morning snack', lunch: 'Lunch', eveningSnack: 'Evening snack', dinner: 'Dinner',
};
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const GROCERY_CATEGORIES = ['vegetables', 'fruits', 'grains', 'dairy', 'protein', 'spices', 'other'];

const num = (v, max = 5000) => {
  const n = Math.round(Number(v) * 10) / 10;
  return Number.isFinite(n) && n >= 0 && n <= max ? n : null;
};
const str = (v, max = 400) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : null);

export function cleanIngredient(i) {
  if (!i || typeof i !== 'object') return null;
  const name = str(i.name, 80);
  if (!name) return null;
  const category = GROCERY_CATEGORIES.includes(i.category) ? i.category : 'other';
  return { name, quantity: num(i.quantity, 10000) ?? 1, unit: str(i.unit, 20) || 'pc', category };
}

export function cleanMeal(m, slot) {
  if (!m || typeof m !== 'object') throw new Error(`Meal for ${slot} is missing`);
  const name = str(m.name, 100);
  if (!name) throw new Error(`Meal for ${slot} has no name`);
  const ingredients = (Array.isArray(m.ingredients) ? m.ingredients : []).map(cleanIngredient).filter(Boolean);
  if (!ingredients.length) throw new Error(`"${name}" has no ingredients`);
  const calories = num(m.calories);
  if (calories === null || calories < 20) throw new Error(`"${name}" has invalid calories`);
  return {
    slot,
    name,
    description: str(m.description) || '',
    ingredients,
    portion: str(m.portion, 80) || '1 serving',
    calories: Math.round(calories),
    protein: num(m.protein, 300) ?? 0,
    carbs: num(m.carbs, 600) ?? 0,
    fat: num(m.fat, 300) ?? 0,
    prepTime: Math.round(num(m.prepTime, 600) ?? 15),
    instructions: (Array.isArray(m.instructions) ? m.instructions : []).map((s) => str(s, 300)).filter(Boolean).slice(0, 10),
    cost: num(m.cost, 100000),
    image: str(m.image, 300) || undefined,
  };
}

export function cleanDay(d, slots, fallbackName) {
  if (!d || !Array.isArray(d.meals)) throw new Error(`Day ${fallbackName} has no meals`);
  // Accept the AI's meals in order if it forgot or misspelled the "slot" keys.
  if (d.meals.length === slots.length && !slots.every((s) => d.meals.some((m) => m && m.slot === s))) {
    d = { ...d, meals: d.meals.map((m, k) => ({ ...m, slot: slots[k] })) };
  }
  const meals = slots.map((slot) => {
    const found = d.meals.find((m) => m && m.slot === slot);
    return cleanMeal(found, slot);
  });
  return { day: DAYS.includes(d.day) ? d.day : fallbackName, meals };
}

export function cleanPlan(raw, mealsPerDay) {
  const slots = SLOTS_BY_COUNT[mealsPerDay] || SLOTS_BY_COUNT[5];
  if (!raw || !Array.isArray(raw.days) || raw.days.length < 7) throw new Error('Plan must contain 7 days');
  return {
    days: raw.days.slice(0, 7).map((d, i) => cleanDay(d, slots, DAYS[i])),
    tips: (Array.isArray(raw.tips) ? raw.tips : []).map((t) => str(t, 300)).filter(Boolean).slice(0, 8),
  };
}

export function dayTotals(day) {
  return day.meals.reduce(
    (t, m) => ({
      calories: t.calories + m.calories,
      protein: Math.round((t.protein + m.protein) * 10) / 10,
      carbs: Math.round((t.carbs + m.carbs) * 10) / 10,
      fat: Math.round((t.fat + m.fat) * 10) / 10,
      cost: t.cost + (m.cost || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, cost: 0 },
  );
}

// ---- Allergy safety ----
const ALLERGEN_WORDS = {
  nut: ['nut', 'almond', 'cashew', 'walnut', 'pistachio', 'peanut', 'hazelnut', 'pecan'],
  peanut: ['peanut', 'groundnut'],
  dairy: ['milk', 'paneer', 'cheese', 'curd', 'yogurt', 'yoghurt', 'ghee', 'butter', 'cream', 'whey', 'feta', 'mozzarella'],
  milk: ['milk', 'paneer', 'cheese', 'curd', 'yogurt', 'yoghurt', 'ghee', 'butter', 'cream', 'whey'],
  lactose: ['milk', 'paneer', 'cheese', 'curd', 'yogurt', 'yoghurt', 'cream', 'whey'],
  gluten: ['wheat', 'atta', 'bread', 'roti', 'chapati', 'pasta', 'barley', 'rye', 'semolina', 'suji', 'rava', 'couscous', 'maida', 'seitan', 'noodle', 'tortilla', 'pita'],
  wheat: ['wheat', 'atta', 'bread', 'roti', 'chapati', 'pasta', 'semolina', 'suji', 'rava', 'maida', 'tortilla', 'pita'],
  egg: ['egg'],
  soy: ['soy', 'tofu', 'edamame', 'tempeh'],
  fish: ['fish', 'salmon', 'tuna', 'mackerel', 'sardine', 'cod', 'tilapia'],
  shellfish: ['shrimp', 'prawn', 'crab', 'lobster', 'shellfish'],
  sesame: ['sesame', 'tahini', 'til'],
};

/** Turn the user's allergy text + restriction checkboxes into a list of words that must not appear. */
export function blockedWords(prefs = {}) {
  const words = new Set();
  const add = (key) => {
    const k = key.toLowerCase().trim().replace(/s$/, '');
    if (!k) return;
    (ALLERGEN_WORDS[k] || ALLERGEN_WORDS[k + 's'] || [k]).forEach((w) => words.add(w));
  };
  (prefs.allergies || []).forEach(add);
  if (prefs.restrictions?.includes('dairy-free')) add('dairy');
  if (prefs.restrictions?.includes('gluten-free')) add('gluten');
  if (prefs.restrictions?.includes('nut-free')) add('nut');
  return [...words];
}

/** Returns a list of problems like 'Peanut chaat contains "peanut"'. Empty = safe. */
export function findAllergyViolations(meals, prefs) {
  const words = blockedWords(prefs);
  if (!words.length) return [];
  const problems = [];
  for (const m of meals) {
    const haystack = [m.name, ...m.ingredients.map((i) => i.name)].join(' | ').toLowerCase();
    for (const w of words) {
      // "coconut" and "nutmeg" are not tree nuts — avoid false alarms on "nut"
      const cleaned = w === 'nut' ? haystack.replace(/coconut|nutmeg|nutrition|nutritional yeast/g, '') : haystack;
      if (new RegExp(`\\b${w}`, 'i').test(cleaned)) { problems.push(`${m.name} contains "${w}"`); break; }
    }
  }
  return problems;
}
