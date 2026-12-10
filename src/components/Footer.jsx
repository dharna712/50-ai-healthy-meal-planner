import { Link } from 'react-router-dom';
import Logo from './Logo';

const COLS = [
  { title: 'Product', links: [['/planner', 'Meal Planner'], ['/plan', 'My Weekly Plan'], ['/grocery', 'Grocery List'], ['/nutrition', 'Nutrition']] },
  { title: 'Discover', links: [['/explore', 'Explore Meals'], ['/profile', 'Saved Plans'], ['/about', 'About & Disclaimer']] },
];

export default function Footer() {
  return (
    <footer className="no-print mt-20 bg-leaf-950 text-leaf-100">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo light />
          <p className="mt-4 text-sm text-leaf-200/80">Eat Better. Live Healthier. Let AI Plan Your Plate.</p>
          <p className="mt-4 text-xs leading-relaxed text-leaf-200/60">
            General wellness information only — not medical advice, diagnosis or treatment. Nutrition values are approximate estimates.
            Please consult a doctor or registered dietitian for medical conditions, pregnancy or prescribed diets.
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <h4 className="font-sans text-sm font-semibold text-white">{c.title}</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {c.links.map(([to, label]) => (
                <li key={to}><Link to={to} className="text-leaf-200/80 hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-leaf-200/60 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} 50 AI Healthy Meal Planner · B.Tech AI &amp; ML student project</span>
          <span>Food photos from Unsplash</span>
        </div>
      </div>
    </footer>
  );
}
