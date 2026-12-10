import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Save, Trash2, Eye, CalendarDays, Sparkles, AlertTriangle } from 'lucide-react';
import { getPrefs, savePrefs, getPlans, deletePlan, setActivePlanId, getActivePlanId } from '../lib/storage';
import { dayTotals } from '../../netlify/lib/planSchema';
import { BasicsFields, GoalDietFields, FoodFields, ExtrasFields, validatePrefs } from '../components/PrefsFields';
import { SourceBadge } from '../components/DemoBanner';
import { useToast } from '../components/Toast';

export default function Profile() {
  const [p, setP] = useState(getPrefs);
  const [errors, setErrors] = useState({});
  const [plans, setPlans] = useState(getPlans);
  const [tab, setTab] = useState('plans');
  const activeId = getActivePlanId();
  const toast = useToast();
  const navigate = useNavigate();

  const set = (k, v) => { setP((prev) => ({ ...prev, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };

  const onSave = (e) => {
    e.preventDefault();
    const errs = validatePrefs(p);
    setErrors(errs);
    if (Object.keys(errs).length) return toast('Please fix the highlighted fields.', 'error');
    savePrefs(p);
    toast('Preferences saved. New plans will use them.');
  };

  const onDelete = (plan) => {
    if (!window.confirm(`Delete “${plan.title}”? This cannot be undone.`)) return;
    deletePlan(plan.id);
    setPlans(getPlans());
    toast('Plan deleted.');
  };

  const onClearAll = () => {
    if (!window.confirm('Delete ALL saved plans, preferences, grocery lists, food logs and chat history from this browser? This cannot be undone.')) return;
    Object.keys(localStorage).filter((k) => k.startsWith('mp.')).forEach((k) => localStorage.removeItem(k));
    setPlans([]);
    setP(getPrefs());
    toast('All your data was removed from this browser.');
  };

  return (
    <div className="container-page max-w-5xl py-10">
      <p className="eyebrow">My plans & preferences</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Your saved space</h1>
      <p className="mt-2 muted">Everything here is stored privately in this browser — no account needed. Clearing browser data will remove it.</p>

      <div className="mt-8 inline-flex rounded-full border border-leaf-200 bg-white p-1" role="tablist">
        {[['plans', `Saved plans (${plans.length})`], ['prefs', 'Preferences']].map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-full px-4 py-2 text-sm font-medium ${tab === k ? 'bg-leaf-700 text-white' : 'text-leaf-800'}`}>{l}</button>
        ))}
      </div>

      {tab === 'plans' && (
        <div className="mt-6">
          {plans.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-leaf-200 py-16 text-center">
              <CalendarDays className="h-10 w-10 text-leaf-300" />
              <p className="mt-3 font-semibold">No saved plans yet</p>
              <p className="mt-1 text-sm muted">Plans you generate are saved here automatically.</p>
              <Link to="/planner" className="btn-primary mt-5"><Sparkles className="h-4 w-4" />Create a plan</Link>
            </div>
          ) : (
            <ul className="grid gap-4 md:grid-cols-2">
              {plans.map((plan) => {
                const avg = Math.round(plan.days.reduce((s, d) => s + dayTotals(d).calories, 0) / 7);
                return (
                  <li key={plan.id} className={`card p-5 ${plan.id === activeId ? 'ring-2 ring-leaf-500' : ''}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="font-sans text-lg font-semibold">{plan.title}</h2>
                        <p className="text-xs muted">Created {new Date(plan.createdAt).toLocaleString()}</p>
                      </div>
                      <SourceBadge source={plan.source} />
                    </div>
                    <p className="mt-3 text-sm muted">
                      {plan.prefs.diet} · {plan.prefs.mealsPerDay} meals/day · avg ~{avg} kcal/day
                      {plan.prefs.allergies?.length ? ` · excludes ${plan.prefs.allergies.join(', ')}` : ''}
                    </p>
                    <p className="mt-2 line-clamp-1 text-sm">{plan.days[0].meals.map((m) => m.name).join(' · ')}</p>
                    <div className="mt-4 flex gap-2">
                      <button className="btn-primary px-4 py-2 text-xs" onClick={() => { setActivePlanId(plan.id); navigate(`/plan?id=${plan.id}`); }}><Eye className="h-3.5 w-3.5" />Open</button>
                      <button className="btn-ghost px-3 py-2 text-xs text-red-700 hover:bg-red-50" onClick={() => onDelete(plan)}><Trash2 className="h-3.5 w-3.5" />Delete</button>
                      {plan.id === activeId && <span className="ml-auto self-center text-xs font-medium text-leaf-700">Current plan</span>}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {tab === 'prefs' && (
        <form onSubmit={onSave} className="mt-6 space-y-6" noValidate>
          {[['Basic information', BasicsFields], ['Goal & diet', GoalDietFields], ['Food, restrictions & allergies', FoodFields], ['Budget & extras', ExtrasFields]].map(([title, Comp]) => (
            <section key={title} className="card p-5 sm:p-7">
              <h2 className="mb-5 font-sans text-lg font-semibold">{title}</h2>
              <Comp p={p} set={set} errors={errors} />
            </section>
          ))}
          <div className="flex flex-wrap gap-3">
            <button className="btn-primary"><Save className="h-4 w-4" />Save preferences</button>
            <Link to="/planner" className="btn-secondary">Generate a new plan</Link>
          </div>
        </form>
      )}

      <div className="mt-12 rounded-2xl border border-red-100 bg-red-50/50 p-5">
        <p className="flex items-center gap-2 font-semibold text-red-800"><AlertTriangle className="h-4 w-4" />Danger zone</p>
        <p className="mt-1 text-sm muted">Remove every plan, preference, grocery list, food log and chat message stored by this site in your browser.</p>
        <button className="btn mt-3 border border-red-200 bg-white text-red-700 hover:bg-red-50" onClick={onClearAll}>Delete all my data</button>
      </div>
    </div>
  );
}
