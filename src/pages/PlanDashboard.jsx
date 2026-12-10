import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { RefreshCw, Printer, ShoppingBasket, Clock, Wallet, Shuffle, Loader2, CalendarDays, Lightbulb, Pencil, Check, FileDown, Sparkles } from 'lucide-react';
import { getActivePlan, getPlan, setActivePlanId, upsertPlan, saveGroceryState } from '../lib/storage';
import { regenerateDay, replaceMeal, createPlan } from '../lib/planService';
import { dayTotals, SLOT_LABELS } from '../../netlify/lib/planSchema';
import { computeTargets } from '../lib/nutrition';
import MealImage from '../components/MealImage';
import MealDetail from '../components/MealDetail';
import DemoBanner, { SourceBadge } from '../components/DemoBanner';
import { ProgressRing, MacroBar, WeekBars } from '../components/Charts';
import { useToast } from '../components/Toast';

export default function PlanDashboard() {
  const [params] = useSearchParams();
  const [plan, setPlan] = useState(() => (params.get('id') && getPlan(params.get('id'))) || getActivePlan());
  const [dayIdx, setDayIdx] = useState(() => {
    const today = (new Date().getDay() + 6) % 7; // Monday = 0
    return today;
  });
  const [busy, setBusy] = useState(null); // 'week' | 'day' | slot key
  const [detail, setDetail] = useState(null);
  const [editingTitle, setEditingTitle] = useState(false);
  const toast = useToast();

  useEffect(() => {
    if (plan) setActivePlanId(plan.id);
  }, [plan?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const targets = useMemo(() => (plan ? computeTargets(plan.prefs) : null), [plan]);
  const weekTotals = useMemo(() => plan?.days.map(dayTotals) || [], [plan]);

  if (!plan) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <CalendarDays className="h-12 w-12 text-leaf-300" />
        <h1 className="mt-5 text-2xl font-semibold">No meal plan yet</h1>
        <p className="mt-2 max-w-sm muted">Answer a few quick questions and we’ll build a personalised 7-day plan for you.</p>
        <Link to="/planner" className="btn-primary mt-6"><Sparkles className="h-4 w-4" />Create my meal plan</Link>
      </div>
    );
  }

  const save = (updated, message) => {
    upsertPlan(updated);
    setPlan(updated);
    if (message) toast(message);
  };

  const day = plan.days[dayIdx];
  const totals = weekTotals[dayIdx];
  const avg = (k) => Math.round(weekTotals.reduce((s, t) => s + t[k], 0) / 7);

  const onReplace = async (slot) => {
    setBusy(slot);
    try {
      const meal = await replaceMeal(plan, dayIdx, slot);
      const days = plan.days.map((d, i) => (i === dayIdx ? { ...d, meals: d.meals.map((m) => (m.slot === slot ? meal : m)) } : d));
      save({ ...plan, days }, `${SLOT_LABELS[slot]} replaced with ${meal.name}.`);
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setBusy(null);
    }
  };

  const onRegenDay = async () => {
    setBusy('day');
    try {
      const newDay = await regenerateDay(plan, dayIdx);
      save({ ...plan, days: plan.days.map((d, i) => (i === dayIdx ? newDay : d)) }, `${day.day}’s meals regenerated.`);
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setBusy(null);
    }
  };

  const onRegenWeek = async () => {
    if (!window.confirm('Replace the whole week with a fresh plan? Your grocery ticks for this plan will reset.')) return;
    setBusy('week');
    try {
      const fresh = await createPlan(plan.prefs);
      saveGroceryState(plan.id, { checked: {}, removed: {}, custom: [] });
      save({ ...fresh, id: plan.id, title: plan.title }, fresh.source === 'demo' ? 'New demo week created.' : 'A brand-new week is ready!');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="container-page py-10">
      {/* Header */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-2"><SourceBadge source={plan.source} /><span className="text-xs muted">Saved automatically in this browser</span></div>
          {editingTitle ? (
            <form className="mt-2 flex gap-2" onSubmit={(e) => { e.preventDefault(); const t = e.target.title.value.trim().slice(0, 60); if (t) save({ ...plan, title: t }, 'Plan renamed.'); setEditingTitle(false); }}>
              <input name="title" defaultValue={plan.title} className="input max-w-xs" autoFocus aria-label="Plan name" />
              <button className="btn-primary" aria-label="Save name"><Check className="h-4 w-4" /></button>
            </form>
          ) : (
            <h1 className="mt-2 flex items-center gap-2 text-3xl font-semibold">
              {plan.title}
              <button onClick={() => setEditingTitle(true)} className="no-print btn-ghost p-2" aria-label="Rename plan"><Pencil className="h-4 w-4" /></button>
            </h1>
          )}
          <p className="mt-1 text-sm muted">Approximate daily target ~{targets.calories} kcal · {targets.protein} g protein</p>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          <Link to="/grocery" className="btn-primary"><ShoppingBasket className="h-4 w-4" />Grocery list</Link>
          <button className="btn-secondary" onClick={onRegenWeek} disabled={!!busy}>
            {busy === 'week' ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}Regenerate week
          </button>
          <button className="btn-secondary" onClick={() => window.print()}><Printer className="h-4 w-4" />Print</button>
          <button className="btn-secondary" onClick={() => { toast('In the print window, choose “Save as PDF” as the destination.', 'info'); setTimeout(() => window.print(), 400); }}><FileDown className="h-4 w-4" />Save as PDF</button>
        </div>
      </div>

      {plan.source === 'demo' && <div className="mt-6"><DemoBanner /></div>}

      {/* Week calendar */}
      <div className="no-print mt-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Days of the week">
        {plan.days.map((d, i) => (
          <button
            key={d.day}
            role="tab"
            aria-selected={i === dayIdx}
            onClick={() => setDayIdx(i)}
            className={`min-w-[92px] flex-1 rounded-2xl border px-3 py-3 text-left transition-colors ${i === dayIdx ? 'border-leaf-700 bg-leaf-700 text-white' : 'border-leaf-100 bg-white hover:border-leaf-300'}`}
          >
            <span className="block text-sm font-semibold">{d.day.slice(0, 3)}</span>
            <span className={`block text-xs ${i === dayIdx ? 'text-leaf-100' : 'muted'}`}>~{weekTotals[i].calories} kcal</span>
          </button>
        ))}
      </div>

      <div className="no-print mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Meals */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-semibold">{day.day}</h2>
            <button className="btn-ghost text-sm" onClick={onRegenDay} disabled={!!busy}>
              {busy === 'day' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Shuffle className="h-4 w-4" />}Regenerate day
            </button>
          </div>
          <div className="space-y-4">
            {day.meals.map((m) => (
              <article key={m.slot} className={`card flex flex-col overflow-hidden sm:flex-row ${busy === m.slot || busy === 'day' ? 'opacity-60' : ''}`}>
                <button className="shrink-0 sm:w-48" onClick={() => setDetail(m)} aria-label={`Open recipe for ${m.name}`}>
                  <MealImage meal={m} className="h-44 w-full sm:h-full" />
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <p className="eyebrow">{SLOT_LABELS[m.slot]}</p>
                  <h3 className="mt-1 font-sans text-lg font-semibold">{m.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm muted">{m.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="chip">~{m.calories} kcal</span>
                    <span className="chip">P {m.protein} g</span>
                    <span className="chip">C {m.carbs} g</span>
                    <span className="chip">F {m.fat} g</span>
                    <span className="chip"><Clock className="h-3 w-3" />{m.prepTime} min</span>
                    {m.cost ? <span className="chip"><Wallet className="h-3 w-3" />~₹{Math.round(m.cost)}</span> : null}
                  </div>
                  <p className="mt-3 line-clamp-1 text-xs muted">Ingredients: {m.ingredients.map((x) => x.name).join(', ')}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    <button className="btn-secondary px-4 py-2 text-xs" onClick={() => setDetail(m)}>View recipe</button>
                    <button className="btn-ghost px-3 py-2 text-xs" onClick={() => onReplace(m.slot)} disabled={!!busy}>
                      {busy === m.slot ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Shuffle className="h-3.5 w-3.5" />}Replace meal
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Side summary */}
        <aside className="space-y-6">
          <div className="card p-6">
            <h3 className="font-sans font-semibold">{day.day}’s planned nutrition</h3>
            <div className="mt-4 flex justify-center"><ProgressRing value={totals.calories} target={targets.calories} /></div>
            <div className="mt-6 space-y-4">
              <MacroBar name="Protein" value={totals.protein} target={targets.protein} tone="protein" />
              <MacroBar name="Carbohydrates" value={totals.carbs} target={targets.carbs} tone="carbs" />
              <MacroBar name="Fat" value={totals.fat} target={targets.fat} tone="fat" />
            </div>
            {totals.cost > 0 && <p className="mt-5 text-sm muted">Approximate food cost today: <b className="text-leaf-900">₹{Math.round(totals.cost)}</b></p>}
            <p className="mt-3 text-xs muted">Planned values are approximate estimates. Log what you actually eat on the <Link to="/nutrition" className="underline">Nutrition</Link> page.</p>
          </div>
          <div className="card p-6">
            <h3 className="font-sans font-semibold">Weekly overview</h3>
            <p className="text-xs muted">Planned calories per day — tap a bar to open that day</p>
            <div className="mt-6"><WeekBars data={plan.days.map((d, i) => ({ label: d.day, value: weekTotals[i].calories }))} target={targets.calories} selected={dayIdx} onSelect={setDayIdx} /></div>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              {[['Avg calories', `${avg('calories')} kcal`], ['Avg protein', `${avg('protein')} g`], ['Avg carbs', `${avg('carbs')} g`], ['Avg fat', `${avg('fat')} g`]].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-cream p-3"><dt className="text-xs muted">{k}</dt><dd className="font-semibold">{v}</dd></div>
              ))}
            </dl>
          </div>
          {plan.tips?.length > 0 && (
            <div className="card p-6">
              <h3 className="flex items-center gap-2 font-sans font-semibold"><Lightbulb className="h-4 w-4 text-leaf-600" />Healthy eating tips</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm muted">{plan.tips.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          )}
        </aside>
      </div>

      {/* Print-only full week */}
      <div className="print-only mt-6">
        {plan.source === 'demo' && <p><b>Demo data — not AI-generated.</b></p>}
        {plan.days.map((d, i) => (
          <div key={d.day} className="mb-6" style={{ breakInside: 'avoid' }}>
            <h2 style={{ fontSize: 18, borderBottom: '1px solid #ccc', marginBottom: 6 }}>{d.day} — ~{weekTotals[i].calories} kcal · P {weekTotals[i].protein} g · C {weekTotals[i].carbs} g · F {weekTotals[i].fat} g</h2>
            {d.meals.map((m) => (
              <p key={m.slot} style={{ fontSize: 12, margin: '4px 0' }}>
                <b>{SLOT_LABELS[m.slot]}: {m.name}</b> ({m.portion}, ~{m.calories} kcal) — {m.ingredients.map((x) => `${x.name} ${x.quantity}${x.unit}`).join(', ')}
              </p>
            ))}
          </div>
        ))}
        <p style={{ fontSize: 10 }}>Nutrition values are approximate. General wellness information, not medical advice. — 50 AI Healthy Meal Planner</p>
      </div>

      {detail && <MealDetail meal={detail} onClose={() => setDetail(null)} badge={plan.source === 'demo' ? 'Demo data' : 'AI-generated'} />}
    </div>
  );
}
