// Talks to our Netlify Functions. The Gemini API key lives ONLY on the server (Netlify env vars).
import { cleanPlan, cleanDay, cleanMeal, findAllergyViolations, SLOTS_BY_COUNT, DAYS } from '../../netlify/lib/planSchema';

export class NotConfiguredError extends Error {
  constructor() {
    super('AI is not configured');
    this.code = 'not_configured';
  }
}

async function callFunction(name, body) {
  let res;
  try {
    res = await fetch(`/.netlify/functions/${name}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Network error — please check your internet connection and try again.');
  }
  // When running plain `npm run dev` (no Netlify), the function doesn't exist → treat as "not configured".
  const type = res.headers.get('content-type') || '';
  if (res.status === 404 || !type.includes('application/json')) throw new NotConfiguredError();
  const data = await res.json();
  if (data.error === 'not_configured') throw new NotConfiguredError();
  if (!res.ok) throw new Error(data.message || 'The AI service had a problem. Please try again.');
  return data;
}

// Different "themes" per day so the 7 parallel requests don't all return the same dishes.
const DAY_THEMES = [
  'classic home-style dishes', 'quick and fresh meals', 'legume and lentil focused meals', 'one-pot comfort meals',
  'colourful vegetable-forward meals', 'grain bowls and millets', 'light weekend favourites',
];

function checkSafe(meals, prefs) {
  const problems = findAllergyViolations(meals, prefs);
  if (problems.length) throw new Error(`Safety check failed — the AI suggested an excluded food (${problems[0]}). Please try again.`);
}

/** One day from the AI (validated + allergy-checked in the browser too). */
export async function aiDay(prefs, dayIndex, avoid = []) {
  const slots = SLOTS_BY_COUNT[prefs.mealsPerDay] || SLOTS_BY_COUNT[5];
  const data = await callFunction('generate-plan', { prefs, mode: 'day', dayName: DAYS[dayIndex], theme: DAY_THEMES[dayIndex], avoid });
  const day = cleanDay(data.day, slots, DAYS[dayIndex]);
  checkSafe(day.meals, prefs);
  return { day, tips: Array.isArray(data.tips) ? data.tips : [] };
}

/**
 * A full week. Netlify's free plan stops a function after ~10 seconds, so instead of one huge
 * request we ask for the 7 days in parallel (each is small and fast). Each day retries once.
 */
export async function aiWeek(prefs, onProgress = () => {}) {
  let done = 0;
  const one = async (d) => {
    try {
      return await aiDay(prefs, d);
    } catch (err) {
      if (err.code === 'not_configured') throw err;
      return await aiDay(prefs, d); // one retry
    } finally {
      onProgress(++done);
    }
  };
  const results = await Promise.all(DAYS.map((_, d) => one(d)));
  const tips = [...new Set(results.flatMap((r) => r.tips).filter((t) => typeof t === 'string'))].slice(0, 6);
  return cleanPlan({ days: results.map((r) => r.day), tips }, prefs.mealsPerDay);
}

/** Replace a single meal. */
export async function aiMeal(prefs, slot, avoid = []) {
  const data = await callFunction('generate-plan', { prefs, mode: 'meal', slot, avoid });
  const meal = cleanMeal(data.meal, slot);
  checkSafe([meal], prefs);
  return meal;
}

export async function askNutriAI(messages) {
  const data = await callFunction('chat', { messages });
  if (!data.reply) throw new Error('Empty reply from the assistant.');
  return data.reply;
}
