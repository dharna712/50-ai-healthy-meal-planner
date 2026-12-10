import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sparkles, Loader2, AlertTriangle, RotateCcw, User, Target, Salad, Wallet, ClipboardCheck } from 'lucide-react';
import { getPrefs, savePrefs, upsertPlan, setActivePlanId } from '../lib/storage';
import { createPlan } from '../lib/planService';
import { computeTargets, GOAL_LABELS, ACTIVITY_LABELS } from '../lib/nutrition';
import { useToast } from '../components/Toast';
import { BasicsFields, GoalDietFields, FoodFields, ExtrasFields, validatePrefs, DIETS, CUISINES, BUDGETS } from '../components/PrefsFields';

const STEPS = [
  { title: 'About you', icon: User, fields: ['age', 'height', 'weight'] },
  { title: 'Goal & diet', icon: Target, fields: ['goal', 'diet'] },
  { title: 'Food preferences', icon: Salad, fields: [] },
  { title: 'Budget & extras', icon: Wallet, fields: ['calorieTarget'] },
  { title: 'Review', icon: ClipboardCheck, fields: [] },
];
const label = (list, k) => list.find((x) => x[0] === k)?.[1] || k;

export default function Planner() {
  const [p, setP] = useState(getPrefs);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | error
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();
  const toast = useToast();

  const set = (k, v) => {
    setP((prev) => ({ ...prev, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const next = () => {
    const e = validatePrefs(p, STEPS[step].fields);
    setErrors(e);
    if (Object.keys(e).length) return toast('Please fix the highlighted fields.', 'error');
    savePrefs(p);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const generate = async (forceDemo = false) => {
    const e = validatePrefs(p);
    if (Object.keys(e).length) {
      setErrors(e);
      setStep(0);
      return toast('Some details need fixing first.', 'error');
    }
    savePrefs(p);
    setStatus('loading');
    setProgress(0);
    try {
      const plan = await createPlan(p, { onProgress: setProgress, forceDemo });
      upsertPlan(plan);
      setActivePlanId(plan.id);
      toast(plan.source === 'demo' ? 'Demo meal plan created (AI not connected).' : 'Your AI meal plan is ready!', plan.source === 'demo' ? 'info' : 'success');
      navigate('/plan');
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong.');
      setStatus('error');
    }
  };

  const targets = computeTargets(p);

  if (status === 'loading') {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <Loader2 className="h-10 w-10 animate-spin text-leaf-600" />
        <h1 className="mt-6 text-2xl font-semibold">Planning your week…</h1>
        <p className="mt-2 max-w-md muted">Creating meals that match your goals, diet and allergies, then checking each one for safety.</p>
        <div className="mt-6 h-2 w-64 overflow-hidden rounded-full bg-leaf-100">
          <div className="h-full rounded-full bg-leaf-600 transition-all duration-500" style={{ width: `${Math.max(8, (progress / 7) * 100)}%` }} />
        </div>
        <p className="mt-2 text-xs muted">{progress}/7 days ready</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50"><AlertTriangle className="h-7 w-7 text-red-600" /></div>
        <h1 className="mt-6 text-2xl font-semibold">We couldn’t create your plan</h1>
        <p className="mt-2 max-w-md muted">{errorMsg}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button className="btn-primary" onClick={() => generate(false)}><RotateCcw className="h-4 w-4" />Try again</button>
          <button className="btn-secondary" onClick={() => generate(true)}>Use a demo plan instead</button>
          <button className="btn-ghost" onClick={() => setStatus('idle')}>Edit my answers</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page max-w-4xl py-10 md:py-14">
      <p className="eyebrow">Personalised AI meal planner</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Let’s build your week of healthy meals</h1>

      {/* Step indicator */}
      <ol className="mt-8 grid grid-cols-5 gap-2">
        {STEPS.map((s, idx) => (
          <li key={s.title}>
            <button
              type="button"
              disabled={idx > step}
              onClick={() => setStep(idx)}
              className="w-full text-left disabled:cursor-default"
              aria-current={idx === step ? 'step' : undefined}
            >
              <div className={`h-1.5 rounded-full ${idx <= step ? 'bg-leaf-600' : 'bg-leaf-100'}`} />
              <span className={`mt-2 hidden items-center gap-1.5 text-xs font-medium sm:flex ${idx === step ? 'text-leaf-800' : 'muted'}`}>
                <s.icon className="h-3.5 w-3.5" />{s.title}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm muted sm:hidden">Step {step + 1} of 5 · {STEPS[step].title}</p>

      <form className="card mt-6 p-5 sm:p-8" onSubmit={(e) => { e.preventDefault(); step === 4 ? generate() : next(); }} noValidate>
        <h2 className="mb-6 font-sans text-xl font-semibold">{STEPS[step].title}</h2>
        {step === 0 && <BasicsFields p={p} set={set} errors={errors} />}
        {step === 1 && <GoalDietFields p={p} set={set} errors={errors} />}
        {step === 2 && <FoodFields p={p} set={set} />}
        {step === 3 && <ExtrasFields p={p} set={set} errors={errors} />}
        {step === 4 && (
          <div className="space-y-6">
            <dl className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
              {[
                ['Age', p.age || '—'], ['Activity', ACTIVITY_LABELS[p.activity]], ['Goal', GOAL_LABELS[p.goal]], ['Diet', label(DIETS, p.diet)],
                ['Cuisine', label(CUISINES, p.cuisine)], ['Budget', label(BUDGETS, p.budget)], ['Meals per day', p.mealsPerDay],
                ['Restrictions', [...p.restrictions, p.otherRestriction].filter(Boolean).join(', ') || 'None'],
                ['Allergies', p.allergies.join(', ') || 'None'], ['Dislikes', p.dislikes || 'None'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-leaf-50 pb-2"><dt className="muted">{k}</dt><dd className="text-right font-medium">{v}</dd></div>
              ))}
            </dl>
            <div className="rounded-xl bg-mint p-4 text-sm">
              <p className="font-semibold">Approximate daily target: {targets.calories} kcal · {targets.protein} g protein</p>
              <p className="mt-1 text-xs muted">Based on {targets.method}. This is a general estimate, not medical advice.</p>
            </div>
            {Number(p.age) < 18 && (
              <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">Because you are under 18, please review meal plans with a parent, doctor or dietitian — growing bodies have special needs.</p>
            )}
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-leaf-50 pt-6">
          <button type="button" className="btn-ghost" onClick={() => setStep((s) => s - 1)} disabled={step === 0}><ArrowLeft className="h-4 w-4" />Back</button>
          {step < 4 ? (
            <button type="submit" className="btn-primary">Continue<ArrowRight className="h-4 w-4" /></button>
          ) : (
            <button type="submit" className="btn-primary"><Sparkles className="h-4 w-4" />Generate my meal plan</button>
          )}
        </div>
      </form>
      <p className="mt-4 text-center text-xs muted">Your answers are saved only in this browser. General wellness guidance — not a substitute for medical advice.</p>
    </div>
  );
}
