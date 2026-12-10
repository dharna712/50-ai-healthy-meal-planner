import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBasket, Printer, Plus, Trash2, RotateCcw, Sparkles } from 'lucide-react';
import { getActivePlan, getGroceryState, saveGroceryState, newId } from '../lib/storage';
import { buildGroceryList, CATEGORY_LABELS } from '../lib/grocery';
import { SourceBadge } from '../components/DemoBanner';
import { useToast } from '../components/Toast';

export default function Grocery() {
  const plan = useMemo(getActivePlan, []);
  const [state, setState] = useState(() => (plan ? getGroceryState(plan.id) : null));
  const [newItem, setNewItem] = useState({ name: '', qty: '', category: 'other' });
  const [error, setError] = useState('');
  const toast = useToast();
  const items = useMemo(() => (plan ? buildGroceryList(plan) : []), [plan]);

  if (!plan) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <ShoppingBasket className="h-12 w-12 text-leaf-300" />
        <h1 className="mt-5 text-2xl font-semibold">Your grocery list is empty</h1>
        <p className="mt-2 max-w-sm muted">Create a meal plan and we’ll combine every ingredient for the week into one tidy list.</p>
        <Link to="/planner" className="btn-primary mt-6"><Sparkles className="h-4 w-4" />Create a meal plan</Link>
      </div>
    );
  }

  const update = (s) => {
    setState(s);
    saveGroceryState(plan.id, s);
  };
  const toggle = (key) => update({ ...state, checked: { ...state.checked, [key]: !state.checked[key] } });
  const remove = (key, name) => {
    update({ ...state, removed: { ...state.removed, [key]: true } });
    toast(`Removed ${name}.`);
  };
  const removeCustom = (id) => update({ ...state, custom: state.custom.filter((c) => c.id !== id) });
  const addCustom = (e) => {
    e.preventDefault();
    const name = newItem.name.trim();
    if (!name) return setError('Please type an item name.');
    if (name.length > 60) return setError('Keep item names under 60 characters.');
    update({ ...state, custom: [...state.custom, { id: newId(), name, quantityLabel: newItem.qty.trim().slice(0, 20) || '—', category: newItem.category }] });
    setNewItem({ name: '', qty: '', category: newItem.category });
    setError('');
    toast(`Added ${name}.`);
  };

  const visible = [
    ...items.filter((x) => !state.removed[x.key]),
    ...state.custom.map((c) => ({ ...c, key: `custom-${c.id}`, custom: true })),
  ];
  const grouped = Object.keys(CATEGORY_LABELS).map((cat) => [cat, visible.filter((x) => x.category === cat)]).filter(([, list]) => list.length);
  const doneCount = visible.filter((x) => state.checked[x.key]).length;
  const removedCount = Object.keys(state.removed).length;

  return (
    <div className="container-page max-w-5xl py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Smart grocery list</p>
          <h1 className="mt-2 text-3xl font-semibold">Shopping for “{plan.title}”</h1>
          <div className="mt-2 flex items-center gap-2"><SourceBadge source={plan.source} /><span className="text-sm muted">{doneCount} of {visible.length} items bought</span></div>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          <button className="btn-secondary" onClick={() => window.print()}><Printer className="h-4 w-4" />Print list</button>
          {removedCount > 0 && (
            <button className="btn-ghost" onClick={() => { update({ ...state, removed: {} }); toast('Removed items restored.'); }}><RotateCcw className="h-4 w-4" />Restore {removedCount} removed</button>
          )}
          {doneCount > 0 && <button className="btn-ghost" onClick={() => update({ ...state, checked: {} })}>Uncheck all</button>}
        </div>
      </div>

      <div className="no-print mt-4 h-2 overflow-hidden rounded-full bg-leaf-100">
        <div className="h-full rounded-full bg-leaf-600 transition-all" style={{ width: `${visible.length ? (doneCount / visible.length) * 100 : 0}%` }} />
      </div>

      <form onSubmit={addCustom} className="no-print card mt-6 grid gap-3 p-4 sm:grid-cols-[2fr_1fr_1fr_auto]">
        <input className="input" placeholder="Add your own item, e.g. green tea" value={newItem.name} onChange={(e) => setNewItem({ ...newItem, name: e.target.value })} aria-label="Item name" />
        <input className="input" placeholder="Quantity (optional)" value={newItem.qty} onChange={(e) => setNewItem({ ...newItem, qty: e.target.value })} aria-label="Quantity" />
        <select className="input" value={newItem.category} onChange={(e) => setNewItem({ ...newItem, category: e.target.value })} aria-label="Category">
          {Object.entries(CATEGORY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <button className="btn-primary"><Plus className="h-4 w-4" />Add</button>
        {error && <p className="text-xs font-medium text-red-600 sm:col-span-4">{error}</p>}
      </form>

      <p className="mt-4 text-xs muted">Quantities are approximate totals for all 7 days, combined across recipes. Adjust for what you already have at home.</p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {grouped.map(([cat, list]) => (
          <section key={cat} className="card p-5">
            <h2 className="flex items-center justify-between font-sans text-base font-semibold">
              {CATEGORY_LABELS[cat]}<span className="text-xs font-normal muted">{list.length} items</span>
            </h2>
            <ul className="mt-3 divide-y divide-leaf-50">
              {list.map((x) => (
                <li key={x.key} className="flex items-center gap-3 py-2.5">
                  <input
                    type="checkbox"
                    id={x.key}
                    checked={!!state.checked[x.key]}
                    onChange={() => toggle(x.key)}
                    className="h-5 w-5 shrink-0 rounded accent-leaf-600"
                  />
                  <label htmlFor={x.key} className={`flex-1 cursor-pointer text-sm ${state.checked[x.key] ? 'text-leaf-900/40 line-through' : ''}`}>
                    {x.name}
                    {x.custom && <span className="ml-2 rounded bg-leaf-50 px-1.5 text-[10px] uppercase text-leaf-600">added</span>}
                    {x.usedIn > 1 && <span className="ml-2 text-xs muted">· in {x.usedIn} recipes</span>}
                  </label>
                  <span className="shrink-0 text-sm font-medium text-leaf-800">{x.quantityLabel}</span>
                  <button
                    className="no-print shrink-0 rounded-full p-1.5 text-leaf-900/40 hover:bg-red-50 hover:text-red-600"
                    onClick={() => (x.custom ? removeCustom(x.id) : remove(x.key, x.name))}
                    aria-label={`Remove ${x.name}`}
                  ><Trash2 className="h-4 w-4" /></button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {!grouped.length && <p className="mt-10 text-center muted">All items removed. Use “Restore” above or add your own items.</p>}
    </div>
  );
}
