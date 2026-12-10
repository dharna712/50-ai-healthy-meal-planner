import { Link } from 'react-router-dom';
import { Cpu, ShieldCheck, Database, Cloud, Stethoscope } from 'lucide-react';

export default function About() {
  return (
    <div className="container-page max-w-4xl py-12">
      <p className="eyebrow">About</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Making healthy eating simple, affordable and personal</h1>
      <p className="mt-4 text-lg muted">
        50 AI Healthy Meal Planner is a B.Tech Artificial Intelligence & Machine Learning student project. It uses a large language model
        to turn your goals, food preferences, allergies and budget into a practical 7-day meal plan — with recipes, approximate nutrition and a combined grocery list.
      </p>

      <h2 className="mt-12 text-2xl font-semibold">How the AI works</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {[
          [Cpu, 'Gemini language model', 'Your preferences are turned into a structured prompt. Google’s Gemini model returns the plan as JSON (structured data), not free text.'],
          [ShieldCheck, 'Validation & allergy checks', 'Every response is validated (all days and meals present, sensible numbers) and scanned for your allergens on the server and again in your browser. Unsafe plans are rejected and retried.'],
          [Cloud, 'Secure serverless functions', 'The AI key is stored as a Netlify environment variable and used only inside Netlify Functions — it is never sent to your browser.'],
          [Database, 'Private local storage', 'Your plans, preferences and logs are saved in your own browser’s LocalStorage. No account, no database, no tracking.'],
        ].map(([Icon, t, d]) => (
          <div key={t} className="card p-5">
            <Icon className="h-6 w-6 text-leaf-600" />
            <h3 className="mt-3 font-sans font-semibold">{t}</h3>
            <p className="mt-1 text-sm muted">{d}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-semibold">Tech stack</h2>
      <p className="mt-3 muted">React + Vite, Tailwind CSS, React Router, Lucide icons, Netlify Functions, Google Gemini API, browser LocalStorage.</p>

      <section className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <h2 className="flex items-center gap-2 font-sans text-lg font-semibold text-amber-900"><Stethoscope className="h-5 w-5" />Health disclaimer</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-amber-900/90">
          <li>This website provides general wellness and meal-planning information only. It is not a medical service and does not diagnose, treat or cure any condition.</li>
          <li>Calories, macronutrients and costs are approximate estimates, not laboratory-verified values.</li>
          <li>AI suggestions can be wrong. Always check ingredient labels, especially if you have allergies.</li>
          <li>If you are pregnant or breastfeeding, have an eating disorder, diabetes, kidney or heart disease, any chronic illness, or follow a prescribed diet, please consult a doctor or registered dietitian.</li>
          <li>Meal plans never go below a safe minimum calorie level; we do not support extreme restriction.</li>
        </ul>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/planner" className="btn-primary">Create my meal plan</Link>
        <Link to="/explore" className="btn-secondary">Explore meals</Link>
      </div>
    </div>
  );
}
