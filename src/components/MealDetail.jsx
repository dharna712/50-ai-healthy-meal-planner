import { useEffect } from 'react';
import { X, Clock, Flame, Wallet, Utensils } from 'lucide-react';
import MealImage from './MealImage';

/** Full recipe view in a modal: ingredients, portion, macros, steps, cost. */
export default function MealDetail({ meal, onClose, badge }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);
  if (!meal) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex items-end justify-center bg-leaf-950/50 p-0 sm:items-center sm:p-6" onClick={onClose} role="dialog" aria-modal="true" aria-label={meal.name}>
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <MealImage meal={meal} className="h-52 w-full sm:h-64" />
          <button onClick={onClose} className="absolute right-4 top-4 rounded-full bg-white/90 p-2 shadow" aria-label="Close"><X className="h-5 w-5" /></button>
        </div>
        <div className="p-6 sm:p-8">
          {badge && <span className="chip mb-2">{badge}</span>}
          <h2 className="text-2xl font-semibold">{meal.name}</h2>
          <p className="mt-2 muted">{meal.description}</p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[['Calories', `~${meal.calories} kcal`], ['Protein', `~${meal.protein} g`], ['Carbs', `~${meal.carbs} g`], ['Fat', `~${meal.fat} g`]].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-mint/70 p-3 text-center"><p className="text-xs muted">{k}</p><p className="font-semibold">{v}</p></div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-sm muted">
            <span className="flex items-center gap-1.5"><Utensils className="h-4 w-4" />{meal.portion}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{meal.prepTime} min</span>
            {meal.cost ? <span className="flex items-center gap-1.5"><Wallet className="h-4 w-4" />~₹{Math.round(meal.cost)} per serving</span> : null}
          </div>

          <h3 className="mt-7 font-sans text-base font-semibold">Ingredients</h3>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {meal.ingredients.map((ing) => (
              <li key={ing.name} className="flex justify-between gap-3 rounded-lg border border-leaf-50 px-3 py-2">
                <span>{ing.name}</span><span className="shrink-0 muted">{ing.quantity} {ing.unit}</span>
              </li>
            ))}
          </ul>

          {meal.instructions?.length > 0 && (
            <>
              <h3 className="mt-7 font-sans text-base font-semibold">How to make it</h3>
              <ol className="mt-3 space-y-3 text-sm">
                {meal.instructions.map((s, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-700 text-xs font-semibold text-white">{i + 1}</span>
                    <span className="pt-0.5">{s}</span>
                  </li>
                ))}
              </ol>
            </>
          )}
          <p className="mt-7 flex items-center gap-1.5 text-xs muted"><Flame className="h-3.5 w-3.5" />Nutrition and cost are approximate estimates, not laboratory-verified values.</p>
        </div>
      </div>
    </div>
  );
}
