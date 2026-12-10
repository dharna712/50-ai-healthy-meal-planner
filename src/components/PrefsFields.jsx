// Reusable form fields for preferences. Used by the Meal Planner wizard and the Profile page.
import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { ACTIVITY_LABELS, GOAL_LABELS } from '../lib/nutrition';

export const DIETS = [
  ['vegetarian', 'Vegetarian', 'No meat, fish or eggs'], ['vegan', 'Vegan', 'No animal products'], ['eggetarian', 'Eggetarian', 'Vegetarian + eggs'],
  ['non-vegetarian', 'Non-vegetarian', 'All foods'], ['pescatarian', 'Pescatarian', 'Vegetarian + fish & eggs'],
];
export const CUISINES = [['indian', 'Indian'], ['continental', 'Continental'], ['mediterranean', 'Mediterranean'], ['asian', 'Asian'], ['mixed', 'Mixed cuisine']];
export const RESTRICTIONS = [['dairy-free', 'Dairy-free'], ['gluten-free', 'Gluten-free'], ['low-sugar', 'Low-sugar preference'], ['nut-free', 'Nut-free']];
export const BUDGETS = [['low', 'Low budget', 'Affordable staples'], ['moderate', 'Moderate', 'Some variety'], ['flexible', 'Flexible', 'Any ingredients']];
export const COOK_TIMES = [['quick', 'Quick (< 20 min)'], ['medium', 'Medium (< 40 min)'], ['relaxed', 'I enjoy cooking']];

export function OptionCard({ selected, onClick, title, subtitle, type = 'radio' }) {
  return (
    <button
      type="button"
      role={type}
      aria-checked={selected}
      onClick={onClick}
      className={`rounded-xl border px-4 py-3 text-left transition-colors ${selected ? 'border-leaf-600 bg-mint ring-1 ring-leaf-600' : 'border-leaf-200 bg-white hover:border-leaf-400'}`}
    >
      <span className="block text-sm font-semibold">{title}</span>
      {subtitle && <span className="mt-0.5 block text-xs muted">{subtitle}</span>}
    </button>
  );
}

export function FieldError({ msg }) {
  return msg ? <p className="mt-1 text-xs font-medium text-red-600">{msg}</p> : null;
}

/** Text input that turns comma/Enter separated words into removable tags. */
export function TagInput({ value, onChange, placeholder }) {
  const [text, setText] = useState('');
  const add = () => {
    const parts = text.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
    if (parts.length) onChange([...new Set([...value, ...parts])].slice(0, 20));
    setText('');
  };
  return (
    <div>
      <div className="flex gap-2">
        <input
          className="input"
          value={text}
          placeholder={placeholder}
          maxLength={60}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); } }}
        />
        <button type="button" className="btn-secondary shrink-0" onClick={add}><Plus className="h-4 w-4" />Add</button>
      </div>
      {value.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {value.map((t) => (
            <span key={t} className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">
              {t}
              <button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(value.filter((x) => x !== t))}><X className="h-3 w-3" /></button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Validation for all preference fields. Returns { field: message }. */
export function validatePrefs(p, fields) {
  const e = {};
  const has = (f) => !fields || fields.includes(f);
  if (has('age')) {
    const a = Number(p.age);
    if (!p.age) e.age = 'Please enter your age.';
    else if (!Number.isInteger(a) || a < 13 || a > 100) e.age = 'Age must be a whole number between 13 and 100.';
  }
  if (has('height') && p.height && (Number(p.height) < 100 || Number(p.height) > 250)) e.height = 'Height should be between 100 and 250 cm.';
  if (has('weight') && p.weight && (Number(p.weight) < 25 || Number(p.weight) > 300)) e.weight = 'Weight should be between 25 and 300 kg.';
  if (has('calorieTarget') && p.calorieTarget && (Number(p.calorieTarget) < 1200 || Number(p.calorieTarget) > 4500)) {
    e.calorieTarget = 'For safety, choose between 1200 and 4500 kcal, or leave it blank.';
  }
  if (has('diet') && !p.diet) e.diet = 'Choose a diet type.';
  if (has('goal') && !p.goal) e.goal = 'Choose a goal.';
  return e;
}

export function BasicsFields({ p, set, errors }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="age">Age *</label>
        <input id="age" type="number" inputMode="numeric" className="input" value={p.age} onChange={(e) => set('age', e.target.value)} placeholder="e.g. 21" />
        <FieldError msg={errors.age} />
      </div>
      <div>
        <label className="label" htmlFor="gender">Gender <span className="muted font-normal">(optional)</span></label>
        <select id="gender" className="input" value={p.gender} onChange={(e) => set('gender', e.target.value)}>
          <option value="">Prefer not to say</option><option value="female">Female</option><option value="male">Male</option><option value="other">Other</option>
        </select>
      </div>
      <div>
        <label className="label" htmlFor="height">Height in cm <span className="muted font-normal">(optional)</span></label>
        <input id="height" type="number" inputMode="numeric" className="input" value={p.height} onChange={(e) => set('height', e.target.value)} placeholder="e.g. 165" />
        <FieldError msg={errors.height} />
      </div>
      <div>
        <label className="label" htmlFor="weight">Weight in kg <span className="muted font-normal">(optional)</span></label>
        <input id="weight" type="number" inputMode="decimal" className="input" value={p.weight} onChange={(e) => set('weight', e.target.value)} placeholder="e.g. 60" />
        <FieldError msg={errors.weight} />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="activity">Activity level</label>
        <select id="activity" className="input" value={p.activity} onChange={(e) => set('activity', e.target.value)}>
          {Object.entries(ACTIVITY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
    </div>
  );
}

export function GoalDietFields({ p, set, errors }) {
  return (
    <div className="space-y-7">
      <fieldset>
        <legend className="label">Health & fitness goal</legend>
        <div className="grid gap-3 sm:grid-cols-3" role="radiogroup">
          {Object.entries(GOAL_LABELS).map(([k, v]) => <OptionCard key={k} title={v} selected={p.goal === k} onClick={() => set('goal', k)} />)}
        </div>
        <FieldError msg={errors.goal} />
      </fieldset>
      <fieldset>
        <legend className="label">Dietary preference</legend>
        <div className="grid gap-3 sm:grid-cols-3" role="radiogroup">
          {DIETS.map(([k, t, s]) => <OptionCard key={k} title={t} subtitle={s} selected={p.diet === k} onClick={() => set('diet', k)} />)}
        </div>
        <FieldError msg={errors.diet} />
      </fieldset>
    </div>
  );
}

export function FoodFields({ p, set }) {
  const toggle = (k) => set('restrictions', p.restrictions.includes(k) ? p.restrictions.filter((x) => x !== k) : [...p.restrictions, k]);
  return (
    <div className="space-y-7">
      <fieldset>
        <legend className="label">Favourite cuisine</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5" role="radiogroup">
          {CUISINES.map(([k, t]) => <OptionCard key={k} title={t} selected={p.cuisine === k} onClick={() => set('cuisine', k)} />)}
        </div>
      </fieldset>
      <fieldset>
        <legend className="label">Dietary restrictions</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {RESTRICTIONS.map(([k, t]) => <OptionCard key={k} type="checkbox" title={t} selected={p.restrictions.includes(k)} onClick={() => toggle(k)} />)}
        </div>
        <input className="input mt-3" maxLength={150} placeholder="Other restrictions (e.g. no onion & garlic, Jain)" value={p.otherRestriction || ''} onChange={(e) => set('otherRestriction', e.target.value)} />
      </fieldset>
      <div>
        <label className="label">Food allergies</label>
        <TagInput value={p.allergies} onChange={(v) => set('allergies', v)} placeholder="Type an allergy, e.g. peanut, and press Enter" />
        <p className="mt-1.5 text-xs muted">Allergies are strictly excluded: every generated meal is automatically checked and rejected if it contains one.</p>
      </div>
    </div>
  );
}

export function ExtrasFields({ p, set, errors }) {
  return (
    <div className="space-y-7">
      <fieldset>
        <legend className="label">Budget</legend>
        <div className="grid gap-3 sm:grid-cols-3" role="radiogroup">
          {BUDGETS.map(([k, t, s]) => <OptionCard key={k} title={t} subtitle={s} selected={p.budget === k} onClick={() => set('budget', k)} />)}
        </div>
      </fieldset>
      <fieldset>
        <legend className="label">Meals per day</legend>
        <div className="grid grid-cols-3 gap-3" role="radiogroup">
          {[[3, 'Breakfast, lunch, dinner'], [4, '+ evening snack'], [5, '+ morning & evening snacks']].map(([n, s]) => (
            <OptionCard key={n} title={`${n} meals`} subtitle={s} selected={Number(p.mealsPerDay) === n} onClick={() => set('mealsPerDay', n)} />
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="cook">Cooking time</label>
          <select id="cook" className="input" value={p.cookingTime} onChange={(e) => set('cookingTime', e.target.value)}>
            {COOK_TIMES.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="kcal">Preferred calories per day <span className="muted font-normal">(optional)</span></label>
          <input id="kcal" type="number" inputMode="numeric" className="input" value={p.calorieTarget} onChange={(e) => set('calorieTarget', e.target.value)} placeholder="Leave blank to estimate" />
          <FieldError msg={errors.calorieTarget} />
        </div>
        <div>
          <label className="label" htmlFor="have">Ingredients you already have</label>
          <input id="have" className="input" maxLength={200} value={p.availableIngredients} onChange={(e) => set('availableIngredients', e.target.value)} placeholder="e.g. oats, bananas, paneer" />
        </div>
        <div>
          <label className="label" htmlFor="dislike">Foods you dislike</label>
          <input id="dislike" className="input" maxLength={200} value={p.dislikes} onChange={(e) => set('dislikes', e.target.value)} placeholder="e.g. mushroom, bitter gourd" />
        </div>
      </div>
    </div>
  );
}
