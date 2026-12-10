// Everything the app remembers lives in the browser's LocalStorage (no account needed).
// Keys are prefixed with "mp." so they don't clash with other sites' data.
const read = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or disabled — app still works for this visit */
  }
  window.dispatchEvent(new Event('mp-storage'));
};

export const DEFAULT_PREFS = {
  age: '', gender: '', height: '', weight: '', activity: 'moderate',
  goal: 'balanced', diet: 'vegetarian', cuisine: 'indian', restrictions: [], allergies: [],
  budget: 'moderate', mealsPerDay: 5, cookingTime: 'medium', availableIngredients: '', dislikes: '', calorieTarget: '',
};

export const getPrefs = () => ({ ...DEFAULT_PREFS, ...read('mp.prefs', {}) });
export const savePrefs = (p) => write('mp.prefs', p);
export const hasSavedPrefs = () => !!localStorage.getItem('mp.prefs');

export const getPlans = () => read('mp.plans', []);
export const getPlan = (id) => getPlans().find((p) => p.id === id) || null;
export const getActivePlanId = () => read('mp.activePlanId', null);
export const setActivePlanId = (id) => write('mp.activePlanId', id);
export const getActivePlan = () => {
  const id = getActivePlanId();
  return (id && getPlan(id)) || getPlans()[0] || null;
};

/** Insert or update a plan. Keeps the 20 most recent. */
export function upsertPlan(plan) {
  const plans = getPlans().filter((p) => p.id !== plan.id);
  write('mp.plans', [plan, ...plans].slice(0, 20));
}
export function deletePlan(id) {
  write('mp.plans', getPlans().filter((p) => p.id !== id));
  localStorage.removeItem(`mp.grocery.${id}`);
  if (getActivePlanId() === id) write('mp.activePlanId', getPlans()[0]?.id || null);
}

export const getGroceryState = (planId) => read(`mp.grocery.${planId}`, { checked: {}, removed: {}, custom: [] });
export const saveGroceryState = (planId, s) => write(`mp.grocery.${planId}`, s);

// "Actually eaten" log for the Nutrition page — only what the user ticks/enters.
export const getFoodLog = () => read('mp.foodlog', {});
export const saveFoodLog = (log) => write('mp.foodlog', log);

export const getChat = () => read('mp.chat', []);
export const saveChat = (msgs) => write('mp.chat', msgs.slice(-30));

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
