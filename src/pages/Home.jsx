import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Wallet, ShoppingBasket, MessageCircleHeart, CalendarDays, ArrowRight, ClipboardList, Cpu, UtensilsCrossed, Clock, Flame, ChevronDown, Quote } from 'lucide-react';
import MealImage from '../components/MealImage';
import { PHOTOS } from '../lib/images';
import { MEALS, DIET_LABEL } from '../lib/mealsData';

const FEATURES = [
  { icon: Sparkles, title: 'AI-personalised plans', text: 'Seven days of breakfasts, lunches, dinners and snacks built around your goals and tastes.' },
  { icon: ShieldCheck, title: 'Allergy-safe by design', text: 'Every suggestion is checked against your allergies and restrictions before you see it.' },
  { icon: Wallet, title: 'Budget-friendly', text: 'Choose a low, moderate or flexible budget and get approximate costs for each meal.' },
  { icon: ShoppingBasket, title: 'Smart grocery list', text: 'Ingredients for the whole week, combined and grouped by aisle. Tick them off as you shop.' },
  { icon: CalendarDays, title: 'Weekly dashboard', text: 'Daily calories, protein, carbs and fat at a glance — swap any meal you don’t fancy.' },
  { icon: MessageCircleHeart, title: 'NutriAI Assistant', text: 'Ask quick food questions: high-protein snacks, what to cook with oats, balanced plates.' },
];

const STEPS = [
  { icon: ClipboardList, title: 'Tell us about you', text: 'Goals, diet type, cuisines, allergies, budget and how much time you have to cook.' },
  { icon: Cpu, title: 'AI builds your week', text: 'Gemini AI drafts a structured 7-day plan; we validate it and run an allergy check.' },
  { icon: UtensilsCrossed, title: 'Cook, shop & adjust', text: 'Follow simple recipes, use the grocery list and swap meals whenever you like.' },
];

const TESTIMONIALS = [
  { name: 'Aditi, 21', role: 'Engineering student', text: 'Finally a plan that works with hostel-friendly, low-budget food. The grocery list saves me so much time.' },
  { name: 'Rahul, 27', role: 'Software developer', text: 'I wanted more protein without eating chicken every day. The vegetarian high-protein ideas were spot on.' },
  { name: 'Meera, 34', role: 'Working parent', text: 'Swapping single meals is my favourite feature — the plan adapts instead of starting over.' },
];

const FAQS = [
  ['Is this free to use?', 'Yes. The planner, grocery list, saved plans and nutrition dashboard are free and work without an account. Your data is stored only in your own browser.'],
  ['Is this medical advice?', 'No. This is a general wellness and meal-planning tool. It does not diagnose or treat any condition. If you are pregnant, have a chronic illness, an eating disorder or a prescribed diet, please talk to a doctor or registered dietitian.'],
  ['How accurate are the calories and macros?', 'They are approximate estimates based on typical ingredients and portions — useful for planning, not laboratory-verified values.'],
  ['How are my allergies handled?', 'Your allergies are sent to the AI as strict exclusions, and every generated meal is also checked automatically. Meals containing an excluded ingredient are rejected. Always double-check labels of packaged foods.'],
  ['What is “demo mode”?', 'If the site owner has not connected an AI key, the planner builds a sample plan from our curated meal library and clearly labels it as demo data — it is not AI-generated.'],
  ['Do I need to create an account?', 'No. Plans and preferences are saved in your browser’s local storage, so they stay after a refresh on the same device.'],
];

const popular = ['paneer-bowl', 'moong-chilla', 'buddha-bowl', 'grilled-chicken-salad', 'oats-banana', 'tofu-stirfry', 'sprouts-chaat', 'rajma-rice'].map((id) => MEALS.find((m) => m.id === id));

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="container-page grid items-center gap-12 pb-16 pt-10 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:pb-24">
          <div>
            <span className="chip"><Sparkles className="h-3.5 w-3.5" /> Eat Better. Live Healthier. Let AI Plan Your Plate.</span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] text-leaf-950 sm:text-5xl lg:text-6xl">
              Healthy Eating,<br /><span className="text-leaf-600">Made Personal.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-leaf-900/70">
              Your AI-powered nutrition companion. Create personalized meal plans that match your goals, preferences and lifestyle.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/planner" className="btn-primary px-6 py-3 text-base">Create My Meal Plan <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/explore" className="btn-secondary px-6 py-3 text-base">Explore Healthy Meals</Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-leaf-100 pt-6">
              {[['7-day', 'meal plans'], ['5', 'diet types'], ['₹0', 'to get started']].map(([v, l]) => (
                <div key={l}><dt className="font-display text-2xl font-semibold text-leaf-800">{v}</dt><dd className="text-xs muted">{l}</dd></div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-soft">
              <MealImage src={PHOTOS.hero} alt="A colourful healthy salad bowl" className="aspect-[4/3.6] w-full" />
            </div>
            <div className="card absolute -bottom-6 left-4 w-56 p-4 sm:-left-6">
              <p className="eyebrow">Today · Lunch</p>
              <p className="mt-1 font-semibold">Paneer Tikka Quinoa Bowl</p>
              <div className="mt-3 flex gap-3 text-xs muted">
                <span className="flex items-center gap-1"><Flame className="h-3.5 w-3.5 text-leaf-600" />~560 kcal</span>
                <span>30 g protein</span>
              </div>
            </div>
            <div className="card absolute -top-4 right-4 hidden items-center gap-2 px-4 py-3 sm:flex">
              <ShieldCheck className="h-5 w-5 text-leaf-600" />
              <span className="text-sm font-medium">Allergy check passed</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-white py-20">
        <div className="container-page">
          <SectionHead eyebrow="Features" title="Everything you need to eat well, in one place" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-leaf-100 bg-cream/60 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-leaf-700 text-white"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-4 font-sans text-base font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20">
        <div className="container-page">
          <SectionHead eyebrow="How it works" title="From preferences to plate in three steps" />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, idx) => (
              <li key={title} className="card relative p-7">
                <span className="absolute right-6 top-5 font-display text-5xl font-semibold text-leaf-100">{idx + 1}</span>
                <Icon className="h-7 w-7 text-leaf-600" />
                <h3 className="mt-5 font-sans text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* POPULAR MEALS */}
      <section className="bg-white py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHead eyebrow="Popular" title="Healthy meals people love" align="left" />
            <Link to="/explore" className="btn-secondary self-start">View all meals <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((m) => (
              <Link to={`/explore?meal=${m.id}`} key={m.id} className="card group overflow-hidden transition-transform hover:-translate-y-0.5">
                <MealImage meal={m} className="h-40 w-full" />
                <div className="p-4">
                  <span className="chip">{DIET_LABEL[m.diet]}</span>
                  <h3 className="mt-2 font-sans font-semibold group-hover:text-leaf-700">{m.name}</h3>
                  <div className="mt-2 flex gap-3 text-xs muted">
                    <span>~{m.calories} kcal</span><span>{m.protein} g protein</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{m.prepTime} min</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[2rem] shadow-soft">
            <MealImage src={PHOTOS.heroAlt} alt="Fresh vegetables, grains and fruit on a table" className="aspect-[5/4] w-full" />
          </div>
          <div>
            <SectionHead eyebrow="Why plan your meals?" title="Small decisions, made once, pay off all week" align="left" />
            <ul className="mt-8 space-y-5">
              {[
                ['Less decision fatigue', 'Know what’s for breakfast, lunch and dinner before you get hungry.'],
                ['Better balance', 'Protein, fibre-rich carbs and healthy fats spread sensibly across the day.'],
                ['Save money and reduce waste', 'Buy only what your plan needs, using one combined shopping list.'],
                ['Build lasting habits', 'Simple, repeatable meals you actually enjoy are easier to stick with.'],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-100 text-leaf-700">✓</span>
                  <div><p className="font-semibold">{t}</p><p className="text-sm muted">{d}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-mint/60 py-20">
        <div className="container-page">
          <SectionHead eyebrow="Sample testimonials" title="What it could feel like" />
          <p className="mx-auto mt-3 max-w-xl text-center text-xs muted">These are illustrative sample testimonials written for this student project — not reviews from real users.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="card p-6">
                <Quote className="h-6 w-6 text-leaf-300" />
                <blockquote className="mt-3 text-sm leading-relaxed text-leaf-900/80">{t.text}</blockquote>
                <figcaption className="mt-5 text-sm"><span className="font-semibold">{t.name}</span> <span className="muted">· {t.role}</span>
                  <span className="ml-2 rounded bg-leaf-50 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-leaf-600">Sample</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container-page max-w-3xl">
          <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
          <div className="mt-10 divide-y divide-leaf-100 rounded-2xl border border-leaf-100 bg-white">
            {FAQS.map(([q, a]) => (
              <details key={q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {q}<ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page">
        <div className="flex flex-col items-center gap-6 rounded-[2rem] bg-leaf-800 px-6 py-14 text-center text-white">
          <h2 className="max-w-2xl text-3xl font-semibold sm:text-4xl">Ready to plan a healthier week?</h2>
          <p className="max-w-lg text-leaf-100/80">It takes about two minutes. No sign-up required.</p>
          <Link to="/planner" className="btn bg-white px-6 py-3 text-base text-leaf-800 hover:bg-mint">Create My Meal Plan <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </>
  );
}

export function SectionHead({ eyebrow, title, align = 'center' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{title}</h2>
    </div>
  );
}
