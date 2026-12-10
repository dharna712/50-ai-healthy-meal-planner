// Creates meal plans: uses the AI when it's configured, otherwise clearly-labelled demo data.
import { aiWeek, aiDay, aiMeal } from './api';
import { demoWeek, demoDay, demoMeal } from './demoPlan';
import { computeTargets } from './nutrition';
import { newId } from './storage';
import { DAYS } from '../../netlify/lib/planSchema';

const withTarget = (prefs) => ({ ...prefs, targetCalories: computeTargets(prefs).calories });

/**
 * Returns a new plan. If allowDemo is true and the AI isn't configured, returns a demo plan (source: "demo").
 * Any other AI error is thrown so the UI can show it with a retry button.
 */
export async function createPlan(prefs, { onProgress, allowDemo = true, forceDemo = false } = {}) {
  const p = withTarget(prefs);
  let content;
  let source = 'ai';
  if (forceDemo) {
    content = demoWeek(p);
    source = 'demo';
  } else {
    try {
      content = await aiWeek(p, onProgress);
    } catch (err) {
      if (err.code !== 'not_configured' || !allowDemo) throw err;
      content = demoWeek(p);
      source = 'demo';
    }
  }
  const now = new Date();
  return {
    id: newId(),
    createdAt: now.toISOString(),
    title: `Week of ${now.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}`,
    source,
    prefs: p,
    ...content,
  };
}

export async function regenerateDay(plan, dayIndex) {
  const avoid = plan.days[dayIndex].meals.map((m) => m.name);
  if (plan.source === 'demo') return demoDay(plan.prefs, dayIndex, avoid);
  return (await aiDay(plan.prefs, dayIndex, avoid)).day;
}

export async function replaceMeal(plan, dayIndex, slot) {
  const avoid = plan.days.flatMap((d) => d.meals.filter((m) => m.slot === slot).map((m) => m.name));
  if (plan.source === 'demo') {
    const current = plan.days[dayIndex].meals.find((m) => m.slot === slot)?.name;
    const meal = demoMeal(plan.prefs, slot, plan.days[dayIndex].meals.map((m) => m.name), Math.floor(Math.random() * 50));
    if (!meal || meal.name === current) throw new Error('No other sample meals match your preferences for this slot. Connect the AI for more variety.');
    return meal;
  }
  return aiMeal(plan.prefs, slot, avoid);
}

export { DAYS };
