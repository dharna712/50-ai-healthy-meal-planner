// DEMO MODE: builds a sample plan from the local meal library when the AI is not configured.
// It is always labelled as demo data in the UI — it is NOT AI-generated.
import { MEALS, dietAllows } from './mealsData';
import { SLOTS_BY_COUNT, DAYS, findAllergyViolations } from '../../netlify/lib/planSchema';

const slotType = (slot) => (slot === 'morningSnack' || slot === 'eveningSnack' ? 'snack' : slot);

function candidates(prefs, slot) {
  const dislikes = (prefs.dislikes || '').toLowerCase().split(',').map((s) => s.trim()).filter(Boolean);
  let list = MEALS.filter(
    (m) =>
      m.types.includes(slotType(slot)) &&
      dietAllows(prefs.diet, m.diet) &&
      findAllergyViolations([m], prefs).length === 0 &&
      !dislikes.some((d) => [m.name, ...m.ingredients.map((x) => x.name)].join(' ').toLowerCase().includes(d)),
  );
  if (prefs.budget === 'low') list = [...list].sort((a, b) => a.cost - b.cost);
  if (prefs.cuisine && prefs.cuisine !== 'mixed') {
    list = [...list].sort((a, b) => (b.cuisine === prefs.cuisine) - (a.cuisine === prefs.cuisine));
  }
  return list;
}

const toPlanMeal = (m, slot) => ({
  slot, name: m.name, description: m.description, ingredients: m.ingredients.map((x) => ({ ...x })), portion: m.portion,
  calories: m.calories, protein: m.protein, carbs: m.carbs, fat: m.fat, prepTime: m.prepTime, instructions: m.instructions,
  cost: m.cost, image: m.image,
});

/** Pick a meal for a slot, avoiding names in `avoid`. Returns null if nothing safe exists. */
export function demoMeal(prefs, slot, avoid = [], seed = 0) {
  const list = candidates(prefs, slot);
  if (!list.length) return null;
  const fresh = list.filter((m) => !avoid.includes(m.name));
  const pool = fresh.length ? fresh : list;
  return toPlanMeal(pool[seed % pool.length], slot);
}

export function demoDay(prefs, dayIndex, avoid = []) {
  const slots = SLOTS_BY_COUNT[prefs.mealsPerDay] || SLOTS_BY_COUNT[5];
  const used = [...avoid];
  const meals = slots.map((slot, k) => {
    const m = demoMeal(prefs, slot, used, dayIndex * 3 + k + Math.floor(Math.random() * 5));
    if (m) used.push(m.name); // no dish twice in one day
    return m;
  });
  if (meals.some((m) => !m)) {
    throw new Error('The sample library has no meals that fit all of your restrictions for every meal slot. Connect the AI for fully custom plans.');
  }
  return { day: DAYS[dayIndex], meals };
}

export function demoWeek(prefs) {
  return {
    days: DAYS.map((_, d) => demoDay(prefs, d)),
    tips: [
      'Fill half your plate with vegetables at lunch and dinner.',
      'Include a protein source (dal, beans, paneer, tofu, eggs, fish or chicken) in every main meal.',
      'Drink water regularly through the day; thirst is easily mistaken for hunger.',
      'Prep grains and soaked legumes in batches on Sunday to save weekday cooking time.',
      'Choose whole fruits over juices to keep the fibre.',
    ],
  };
}
