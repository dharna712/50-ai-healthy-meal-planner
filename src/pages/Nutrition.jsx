import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Beef, Wheat, Droplet, Flame, Info } from 'lucide-react';
import { getPrefs, getActivePlan, getFoodLog, saveFoodLog, hasSavedPrefs, newId } from '../lib/storage';
import { computeTargets } from '../lib/nutrition';
import { dayTotals, SLOT_LABELS } from '../../netlify/lib/planSchema';
import { MacroBar, WeekBars } from '../components/Charts';
import { useToast } from '../components/Toast';

const todayKey = () => new Date().toLocaleDateString('en-CA'); // local date as YYYY-MM-DD
const r = (n) => Math.round(n);

export default function Nutrition() {
  const prefs = useMemo(getPrefs, []);
  const plan = useMemo(getActivePlan, []);
  const targets = computeTargets(plan?.prefs || prefs);
  const [log, setLog] = useState(getFoodLog);
  const [form, setForm] = useState({ name: '', calories: '', protein: '', carbs: '', fat: '' });
  const [err, setErr] = useState('');
  const toast = useToast();

  const key = todayKey();
  const todayIdx = (new Date().getDay() + 6) % 7;
  const plannedDay = plan?.days[todayIdx];
  const planned = plannedDay ? dayTotals(plannedDay) : null;
  const entries = log[key] || [];
  const eaten = entries.reduce((t, e) => ({ calories: t.calories + e.calories, protein: t.protein + e.protein, carbs: t.carbs + e.carbs, fat: t.fat + e.fat }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

  const persist = (list) => {
    const next = { ...log, [key]: list };
    // keep only the last 30 days
    Object.keys(next).sort().slice(0, -30).forEach((k) => delete next[k]);
    setLog(next);
    saveFoodLog(next);
  };

  const togglePlanned = (meal) => {
    const id = `plan-${meal.slot}`;
    if (entries.some((e) => e.id === id)) return persist(entries.filter((e) => e.id !== id));
    persist([...entries, { id, name: meal.name, calories: meal.calories, protein: meal.protein, carbs: meal.carbs, fat: meal.fat }]);
    toast(`Logged ${meal.name}.`);
  };

  const addCustom = (e) => {
    e.preventDefault();
    const n = (v) => (v === '' ? 0 : Number(v));
    if (!form.name.trim()) return setErr('Enter what you ate.');
    const vals = ['calories', 'protein', 'carbs', 'fat'].map((k) => n(form[k]));
    if (vals.some((v) => !Number.isFinite(v) || v < 0 || v > 5000)) return setErr('Use numbers between 0 and 5000.');
    if (!vals[0]) return setErr('Enter approximate calories.');
    persist([...entries, { id: newId(), name: form.name.trim().slice(0, 60), calories: vals[0], protein: vals[1], carbs: vals[2], fat: vals[3] }]);
    setForm({ name: '', calories: '', protein: '', carbs: '', fat: '' });
    setErr('');
    toast('Food added to today’s log.');
  };

  const weekData = plan ? plan.days.map((d) => ({ label: d.day, value: dayTotals(d).calories })) : [];

  return (
    <div className="container-page py-10">
      <p className="eyebrow">Nutrition dashboard</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Your daily nutrition, in plain language</h1>
      {!hasSavedPrefs() && (
        <p className="mt-3 rounded-xl bg-mint p-3 text-sm">These targets use general defaults. <Link to="/planner" className="font-semibold underline">Add your details</Link> for a personalised estimate.</p>
      )}

      {/* Targets */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          [Flame, 'Calories', `${targets.calories}`, 'kcal / day', 'Energy from food. Your body uses it for everything from breathing to exercise.'],
          [Beef, 'Protein', `${targets.protein}`, 'g / day', 'Builds and repairs muscle, keeps you full. Found in dal, paneer, tofu, eggs, fish, chicken.'],
          [Wheat, 'Carbohydrates', `${targets.carbs}`, 'g / day', 'Your main fuel. Prefer whole grains, millets, fruit and vegetables.'],
          [Droplet, 'Fat', `${targets.fat}`, 'g / day', 'Needed for hormones and vitamins. Choose nuts, seeds, oils in moderation.'],
        ].map(([Icon, name, v, unit, text]) => (
          <div key={name} className="card p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-leaf-700"><Icon className="h-4 w-4" />{name} target</div>
            <p className="mt-2 font-display text-3xl font-semibold">{v}<span className="ml-1 font-sans text-sm font-normal muted">{unit}</span></p>
            <p className="mt-2 text-xs muted">{text}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 flex items-start gap-1.5 text-xs muted"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />Targets are approximate, calculated with {targets.method}. They are general wellness estimates — not medical advice.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Planned vs eaten */}
        <section className="card p-6">
          <h2 className="font-sans text-lg font-semibold">Today: planned vs. eaten</h2>
          <p className="text-sm muted">“Planned” comes from your meal plan. “Eaten” only counts what you log below — we don’t track anything automatically.</p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="eyebrow mb-3">Planned</p>
              {planned ? (
                <div className="space-y-4">
                  <MacroBar name="Calories" value={planned.calories} target={targets.calories} unit="kcal" tone="calories" />
                  <MacroBar name="Protein" value={planned.protein} target={targets.protein} />
                  <MacroBar name="Carbs" value={planned.carbs} target={targets.carbs} tone="carbs" />
                  <MacroBar name="Fat" value={planned.fat} target={targets.fat} tone="fat" />
                </div>
              ) : <p className="text-sm muted">No plan yet. <Link to="/planner" className="underline">Create one</Link>.</p>}
            </div>
            <div>
              <p className="eyebrow mb-3">Eaten (logged)</p>
              <div className="space-y-4">
                <MacroBar name="Calories" value={eaten.calories} target={targets.calories} unit="kcal" tone="calories" />
                <MacroBar name="Protein" value={eaten.protein} target={targets.protein} />
                <MacroBar name="Carbs" value={eaten.carbs} target={targets.carbs} tone="carbs" />
                <MacroBar name="Fat" value={eaten.fat} target={targets.fat} tone="fat" />
              </div>
            </div>
          </div>
        </section>

        {/* Log */}
        <section className="card p-6">
          <h2 className="font-sans text-lg font-semibold">Log what you ate today</h2>
          {plannedDay && (
            <div className="mt-4">
              <p className="text-sm font-medium">From your plan ({plannedDay.day}):</p>
              <div className="mt-2 space-y-2">
                {plannedDay.meals.map((m) => {
                  const on = entries.some((e) => e.id === `plan-${m.slot}`);
                  return (
                    <label key={m.slot} className="flex cursor-pointer items-center gap-3 rounded-xl border border-leaf-100 px-3 py-2 text-sm hover:bg-cream">
                      <input type="checkbox" checked={on} onChange={() => togglePlanned(m)} className="h-4 w-4 accent-leaf-600" />
                      <span className="flex-1"><span className="muted">{SLOT_LABELS[m.slot]}:</span> {m.name}</span>
                      <span className="muted">~{m.calories} kcal</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
          <form onSubmit={addCustom} className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
            <input className="input col-span-2 sm:col-span-5" placeholder="Something else, e.g. masala chai" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-label="Food name" />
            {['calories', 'protein', 'carbs', 'fat'].map((k) => (
              <input key={k} type="number" min="0" className="input" placeholder={{ calories: 'kcal', protein: 'P (g)', carbs: 'C (g)', fat: 'F (g)' }[k]} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} aria-label={k} />
            ))}
            <button className="btn-primary"><Plus className="h-4 w-4" />Add</button>
            {err && <p className="col-span-2 text-xs font-medium text-red-600 sm:col-span-5">{err}</p>}
          </form>
          {entries.length > 0 && (
            <ul className="mt-5 divide-y divide-leaf-50 text-sm">
              {entries.map((e) => (
                <li key={e.id} className="flex items-center gap-3 py-2">
                  <span className="flex-1">{e.name}</span>
                  <span className="muted">{r(e.calories)} kcal · P {r(e.protein)} g</span>
                  <button onClick={() => persist(entries.filter((x) => x.id !== e.id))} className="rounded-full p-1.5 text-leaf-900/40 hover:bg-red-50 hover:text-red-600" aria-label={`Remove ${e.name}`}><Trash2 className="h-4 w-4" /></button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Weekly overview */}
      <section className="card mt-6 p-6">
        <h2 className="font-sans text-lg font-semibold">Weekly planned calories</h2>
        {plan ? (
          <div className="mt-6 grid gap-8 lg:grid-cols-[2fr_1fr]">
            <WeekBars data={weekData} target={targets.calories} />
            <div className="space-y-3 text-sm">
              <p className="font-medium">How to read this</p>
              <p className="muted">Each bar is one day of your plan. The dashed line is your approximate daily target. Days a little above or below are perfectly normal — aim for balance across the week, not perfection every day.</p>
              <Link to="/plan" className="btn-secondary mt-2">Open my weekly plan</Link>
            </div>
          </div>
        ) : (
          <p className="mt-3 text-sm muted">Create a meal plan to see your weekly overview. <Link to="/planner" className="underline">Start planning</Link>.</p>
        )}
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          ['The balanced plate', 'Half vegetables and fruit, a quarter protein, a quarter whole grains — plus a little healthy fat.'],
          ['Protein through the day', 'Spreading protein across meals (not just dinner) helps you stay full and supports muscles.'],
          ['Listen to your body', 'Numbers are a guide. Hunger, energy, sleep and how you feel matter too.'],
        ].map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-mint/70 p-5"><p className="font-semibold">{t}</p><p className="mt-1 text-sm muted">{d}</p></div>
        ))}
      </section>
    </div>
  );
}
