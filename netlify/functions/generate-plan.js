// POST /.netlify/functions/generate-plan
// Body: { prefs, mode: "day" | "meal", dayName, slot, avoid: [meal names], theme }
// Generates ONE day (or one meal) with Gemini, validates it, and checks allergies before returning.
import { callGemini, parseJson, isConfigured, json } from '../lib/gemini.js';
import { cleanDay, cleanMeal, findAllergyViolations, blockedWords, SLOTS_BY_COUNT, SLOT_LABELS } from '../lib/planSchema.js';

const DIET_TEXT = {
  vegan: 'VEGAN — no meat, fish, eggs, dairy, ghee, honey or any animal product',
  vegetarian: 'VEGETARIAN — no meat, fish or eggs (dairy allowed)',
  eggetarian: 'EGGETARIAN — vegetarian plus eggs; no meat or fish',
  pescatarian: 'PESCATARIAN — vegetarian plus eggs and fish/seafood; no meat or poultry',
  'non-vegetarian': 'NON-VEGETARIAN — any foods allowed',
};
const BUDGET_TEXT = { low: 'LOW budget — cheap staples (approx ₹40–80 per meal in India)', moderate: 'MODERATE budget', flexible: 'FLEXIBLE budget' };

const SYSTEM = `You are a careful nutrition-planning assistant for a general wellness meal-planning website.
You are not a doctor: never claim to treat or cure any condition and never suggest extreme calorie restriction (never plan a day below 1200 kcal).
You MUST strictly respect the user's diet type, allergies, restrictions and dislikes. If an ingredient is forbidden, never use it, not even as a garnish.
Nutrition values are approximate estimates per serving. Costs are approximate, in Indian Rupees (number only).
Reply with JSON only, no markdown.`;

const MEAL_SHAPE = `{"slot":"<slot key>","name":"string","description":"1 sentence","portion":"e.g. 1 bowl (300 g)","calories":number,"protein":grams,"carbs":grams,"fat":grams,"prepTime":minutes,"cost":rupees,
"ingredients":[{"name":"string","quantity":number,"unit":"g|ml|pc|tsp|tbsp|cup|slice|clove","category":"vegetables|fruits|grains|dairy|protein|spices|other"}],
"instructions":["3 to 5 short steps"]}`;

function describe(prefs, slots) {
  const words = blockedWords(prefs);
  const s = (v) => String(v ?? '').slice(0, 300);
  return [
    `Age: ${s(prefs.age) || 'not given'}; gender: ${s(prefs.gender) || 'not given'}; height: ${s(prefs.height) || '?'} cm; weight: ${s(prefs.weight) || '?'} kg; activity: ${s(prefs.activity)}`,
    `Goal: ${s(prefs.goal)}`,
    `Diet: ${DIET_TEXT[prefs.diet] || DIET_TEXT['non-vegetarian']}`,
    `Cuisine preference: ${s(prefs.cuisine)}`,
    `Restrictions: ${(prefs.restrictions || []).map(s).join(', ') || 'none'}${prefs.otherRestriction ? `; other: ${s(prefs.otherRestriction)}` : ''}`,
    `ALLERGIES (strictly exclude): ${(prefs.allergies || []).map(s).join(', ') || 'none'}`,
    words.length ? `Forbidden ingredient words — none of these may appear in any meal name or ingredient: ${words.join(', ')}` : '',
    `Budget: ${BUDGET_TEXT[prefs.budget] || 'moderate'}`,
    `Cooking time preference: ${s(prefs.cookingTime)} (quick = under 20 min, medium = under 40 min, relaxed = any)`,
    `Ingredients already at home (use where sensible): ${s(prefs.availableIngredients) || 'none listed'}`,
    `Dislikes (avoid): ${s(prefs.dislikes) || 'none'}`,
    `Daily calorie target: about ${s(prefs.targetCalories)} kcal`,
    `Meal slots: ${slots.map((k) => `${k} (${SLOT_LABELS[k]})`).join(', ')}`,
  ].filter(Boolean).join('\n');
}

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'method_not_allowed', message: 'Use POST' });
  if (!isConfigured()) return json(503, { error: 'not_configured', message: 'GEMINI_API_KEY is not set on the server.' });

  let body;
  try {
    body = await req.json();
  } catch {
    return json(400, { error: 'bad_request', message: 'Invalid JSON body' });
  }
  const prefs = body.prefs || {};
  const slots = SLOTS_BY_COUNT[prefs.mealsPerDay] || SLOTS_BY_COUNT[5];
  const avoid = (Array.isArray(body.avoid) ? body.avoid : []).slice(0, 40).map((x) => String(x).slice(0, 80));
  const mode = body.mode === 'meal' ? 'meal' : 'day';
  if (mode === 'meal' && !slots.includes(body.slot)) return json(400, { error: 'bad_request', message: 'Unknown meal slot' });

  const profile = describe(prefs, slots);
  const prompt =
    mode === 'day'
      ? `${profile}\n\nCreate the meal plan for ${String(body.dayName || 'Monday').slice(0, 12)}. ${body.theme ? `For variety, lean towards: ${String(body.theme).slice(0, 120)}.` : ''}
${avoid.length ? `Do not repeat these dishes: ${avoid.join('; ')}.` : ''}
Daily calories should total close to the target. Return JSON exactly like:
{"day":"${String(body.dayName || 'Monday').slice(0, 12)}","meals":[${MEAL_SHAPE} ... one object per slot in this order: ${slots.join(', ')}],
"tips":["3 short practical healthy-eating tips for this person"]}`
      : `${profile}\n\nSuggest ONE replacement meal for the slot "${body.slot}" (${SLOT_LABELS[body.slot]}).
It must be different from: ${avoid.join('; ') || 'n/a'}. Keep calories similar to a typical ${SLOT_LABELS[body.slot]} for this person.
Return JSON exactly like: {"meal":${MEAL_SHAPE}}`;

  // Try up to 2 times: once normally, once more if validation or the allergy check fails.
  let lastError = 'Could not create a valid plan.';
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const text = await callGemini({
        system: SYSTEM,
        contents: [{ role: 'user', parts: [{ text: attempt ? `${prompt}\n\nIMPORTANT: your previous answer was invalid (${lastError}). Follow the rules exactly.` : prompt }] }],
        jsonMode: true,
        maxTokens: mode === 'day' ? 5000 : 1500,
      });
      const raw = parseJson(text);
      if (mode === 'day') {
        const day = cleanDay(raw, slots, body.dayName || 'Monday');
        const problems = findAllergyViolations(day.meals, prefs);
        if (problems.length) throw new Error(`allergy rule broken: ${problems[0]}`);
        const tips = (Array.isArray(raw.tips) ? raw.tips : []).filter((t) => typeof t === 'string').slice(0, 4);
        return json(200, { day, tips });
      }
      const meal = cleanMeal(raw.meal, body.slot);
      const problems = findAllergyViolations([meal], prefs);
      if (problems.length) throw new Error(`allergy rule broken: ${problems[0]}`);
      return json(200, { meal });
    } catch (err) {
      lastError = err.message;
      console.error('generate-plan attempt failed:', err.message);
      if (/too many requests/i.test(err.message)) break;
    }
  }
  return json(502, { error: 'generation_failed', message: /too many/i.test(lastError) ? lastError : 'The AI could not produce a valid, allergy-safe plan this time. Please try again.' });
};
