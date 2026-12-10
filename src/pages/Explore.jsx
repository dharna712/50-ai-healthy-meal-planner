import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Clock, Flame, SearchX } from 'lucide-react';
import { MEALS, EXPLORE_CATEGORIES, DIET_LABEL, inCategory } from '../lib/mealsData';
import MealImage from '../components/MealImage';
import MealDetail from '../components/MealDetail';

export default function Explore() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [diet, setDiet] = useState('any');
  const [maxTime, setMaxTime] = useState('any');
  const [sort, setSort] = useState('popular');

  const openId = params.get('meal');
  const openMeal = MEALS.find((m) => m.id === openId);
  const open = (id) => setParams(id ? { meal: id } : {}, { replace: true });

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = MEALS.filter(
      (m) =>
        inCategory(m, cat) &&
        (diet === 'any' || m.diet === diet) &&
        (maxTime === 'any' || m.prepTime <= Number(maxTime)) &&
        (!q || [m.name, m.description, m.cuisine, ...m.ingredients.map((x) => x.name)].join(' ').toLowerCase().includes(q)),
    );
    if (sort === 'protein') list = [...list].sort((a, b) => b.protein - a.protein);
    if (sort === 'calories') list = [...list].sort((a, b) => a.calories - b.calories);
    if (sort === 'time') list = [...list].sort((a, b) => a.prepTime - b.prepTime);
    if (sort === 'cost') list = [...list].sort((a, b) => a.cost - b.cost);
    return list;
  }, [query, cat, diet, maxTime, sort]);

  const reset = () => { setQuery(''); setCat('All'); setDiet('any'); setMaxTime('any'); setSort('popular'); };

  return (
    <div className="container-page py-10">
      <p className="eyebrow">Explore healthy meals</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Ideas for every plate and budget</h1>
      <p className="mt-2 max-w-2xl muted">A curated sample library of {MEALS.length} wholesome meals. Nutrition and costs are approximate per serving.</p>

      <div className="mt-8 grid gap-3 md:grid-cols-[1fr_auto_auto_auto]">
        <label className="relative">
          <span className="sr-only">Search meals</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-leaf-900/40" />
          <input className="input pl-10" placeholder="Search by meal or ingredient, e.g. paneer, oats" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <select className="input" value={diet} onChange={(e) => setDiet(e.target.value)} aria-label="Diet type">
          <option value="any">Any diet</option>
          {Object.entries(DIET_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select className="input" value={maxTime} onChange={(e) => setMaxTime(e.target.value)} aria-label="Preparation time">
          <option value="any">Any prep time</option><option value="10">≤ 10 min</option><option value="20">≤ 20 min</option><option value="30">≤ 30 min</option>
        </select>
        <select className="input" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by">
          <option value="popular">Sort: Featured</option><option value="protein">Highest protein</option><option value="calories">Lowest calories</option>
          <option value="time">Quickest</option><option value="cost">Cheapest</option>
        </select>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {EXPLORE_CATEGORIES.map((c) => (
          <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${cat === c ? 'border-leaf-700 bg-leaf-700 text-white' : 'border-leaf-200 bg-white hover:border-leaf-400'}`}>{c}</button>
        ))}
      </div>

      <p className="mt-4 text-sm muted">{results.length} meal{results.length === 1 ? '' : 's'} found</p>

      {results.length ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((m) => (
            <button key={m.id} onClick={() => open(m.id)} className="card group overflow-hidden text-left transition-transform hover:-translate-y-0.5">
              <MealImage meal={m} className="h-44 w-full" />
              <div className="p-4">
                <div className="flex flex-wrap gap-1.5">
                  <span className="chip">{DIET_LABEL[m.diet]}</span>
                  <span className="chip capitalize">{m.types.map((t) => (t === 'snack' ? 'Snack' : t)).join(' · ')}</span>
                </div>
                <h3 className="mt-2 font-sans font-semibold group-hover:text-leaf-700">{m.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm muted">{m.description}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs muted">
                  <span className="flex items-center gap-1"><Flame className="h-3 w-3" />~{m.calories} kcal</span>
                  <span>{m.protein} g protein</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{m.prepTime} min</span>
                  <span>~₹{m.cost}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-leaf-200 py-16 text-center">
          <SearchX className="h-10 w-10 text-leaf-300" />
          <p className="mt-3 font-semibold">No meals match these filters</p>
          <button className="btn-secondary mt-4" onClick={reset}>Clear filters</button>
        </div>
      )}

      {openMeal && <MealDetail meal={openMeal} onClose={() => open(null)} badge={`${DIET_LABEL[openMeal.diet]} · sample recipe`} />}
    </div>
  );
}
