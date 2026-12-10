// Simple, general-wellness nutrition targets. These are estimates, not medical advice.
const ACTIVITY = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very: 1.9 };

export const ACTIVITY_LABELS = {
  sedentary: 'Sedentary (little exercise)', light: 'Lightly active (1–3 days/week)', moderate: 'Moderately active (3–5 days/week)',
  active: 'Very active (6–7 days/week)', very: 'Athlete / physical job',
};
export const GOAL_LABELS = {
  weight: 'Weight management', muscle: 'Muscle building', fitness: 'General fitness', balanced: 'Balanced nutrition',
  habits: 'Better eating habits', maintain: 'Maintain current weight',
};

/**
 * Returns approximate daily targets. Uses the Mifflin-St Jeor equation when age, height, weight and gender are given,
 * otherwise a general 2000 kcal reference. Never goes below 1400 kcal (no extreme restriction).
 */
export function computeTargets(prefs = {}) {
  const custom = Number(prefs.calorieTarget);
  let calories;
  let method;
  if (custom >= 1200 && custom <= 4500) {
    calories = custom;
    method = 'your preferred calorie range';
  } else {
    const age = Number(prefs.age), h = Number(prefs.height), w = Number(prefs.weight);
    if (age && h && w && (prefs.gender === 'male' || prefs.gender === 'female')) {
      const bmr = 10 * w + 6.25 * h - 5 * age + (prefs.gender === 'male' ? 5 : -161);
      calories = bmr * (ACTIVITY[prefs.activity] || 1.55);
      method = 'the Mifflin-St Jeor estimate from your age, height, weight and activity';
    } else {
      calories = 2000 * ((ACTIVITY[prefs.activity] || 1.55) / 1.55);
      method = 'a general adult reference adjusted for activity (add height, weight and gender for a personal estimate)';
    }
    if (prefs.goal === 'weight') calories -= 300; // gentle, not extreme
    if (prefs.goal === 'muscle') calories += 250;
  }
  calories = Math.round(Math.min(Math.max(calories, 1400), 4500) / 10) * 10;

  const proteinShare = prefs.goal === 'muscle' ? 0.25 : prefs.goal === 'weight' ? 0.22 : 0.18;
  const fatShare = 0.28;
  return {
    calories,
    protein: Math.round((calories * proteinShare) / 4),
    carbs: Math.round((calories * (1 - proteinShare - fatShare)) / 4),
    fat: Math.round((calories * fatShare) / 9),
    method,
  };
}

export const pct = (v, target) => (target ? Math.min(100, Math.round((v / target) * 100)) : 0);
