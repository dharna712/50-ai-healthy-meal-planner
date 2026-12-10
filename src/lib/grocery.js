// Builds a combined grocery list from all 7 days of a meal plan.
export const CATEGORY_LABELS = {
  vegetables: 'Vegetables', fruits: 'Fruits', grains: 'Grains', dairy: 'Dairy & alternatives',
  protein: 'Protein sources', spices: 'Spices & seasonings', other: 'Other essentials',
};

const pretty = (n) => (Number.isInteger(n) ? String(n) : String(Math.round(n * 10) / 10));

/** Normalise units so "100 g" + "0.2 kg" combine. */
function normalise(qty, unit) {
  const u = (unit || '').toLowerCase().trim();
  if (u === 'kg') return [qty * 1000, 'g'];
  if (u === 'l' || u === 'litre' || u === 'liter') return [qty * 1000, 'ml'];
  if (['pcs', 'piece', 'pieces', 'nos', 'whole'].includes(u)) return [qty, 'pc'];
  if (u === 'tablespoon' || u === 'tbsps') return [qty, 'tbsp'];
  if (u === 'teaspoon' || u === 'tsps') return [qty, 'tsp'];
  return [qty, u || 'pc'];
}

function display(qty, unit) {
  if (unit === 'g' && qty >= 1000) return `${pretty(qty / 1000)} kg`;
  if (unit === 'ml' && qty >= 1000) return `${pretty(qty / 1000)} L`;
  if (unit === 'pc') return `${Math.ceil(qty)} pc`;
  return `${pretty(qty)} ${unit}`;
}

export function buildGroceryList(plan) {
  const map = new Map();
  for (const day of plan?.days || []) {
    for (const meal of day.meals) {
      for (const ing of meal.ingredients) {
        const nameKey = ing.name.toLowerCase().replace(/\s+/g, ' ').trim();
        const [q, unit] = normalise(ing.quantity, ing.unit);
        const key = `${nameKey}|${unit}`;
        const prev = map.get(key);
        if (prev) {
          prev.qty += q;
          prev.meals.add(meal.name);
        } else {
          map.set(key, { key, name: ing.name, qty: q, unit, category: ing.category || 'other', meals: new Set([meal.name]) });
        }
      }
    }
  }
  return [...map.values()]
    .map((x) => ({ ...x, quantityLabel: display(x.qty, x.unit), usedIn: x.meals.size }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
