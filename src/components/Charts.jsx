// Tiny, dependency-free chart pieces (SVG + Tailwind).
export function ProgressRing({ value, target, size = 120, label = 'kcal' }) {
  const r = (size - 12) / 2;
  const c = 2 * Math.PI * r;
  const ratio = target ? Math.min(value / target, 1) : 0;
  return (
    <div className="relative" style={{ width: size, height: size }} role="img" aria-label={`${value} of ${target} ${label}`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="10" className="stroke-leaf-100" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="10" strokeLinecap="round" className="stroke-leaf-600 transition-all duration-700"
          strokeDasharray={c} strokeDashoffset={c * (1 - ratio)} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-2xl font-semibold">{value}</span>
        <span className="text-[11px] muted">of ~{target} {label}</span>
      </div>
    </div>
  );
}

const TONES = { protein: 'bg-leaf-600', carbs: 'bg-amber-400', fat: 'bg-sky-400', calories: 'bg-leaf-500' };

export function MacroBar({ name, value, target, unit = 'g', tone = 'protein' }) {
  const p = target ? Math.min(100, Math.round((value / target) * 100)) : 0;
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="muted">{Math.round(value)} / {target} {unit}</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-leaf-50" role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100} aria-label={name}>
        <div className={`h-full rounded-full ${TONES[tone]} transition-all duration-700`} style={{ width: `${p}%` }} />
      </div>
    </div>
  );
}

/** Vertical bars for 7 days with a dashed target line. data: [{ label, value }] */
export function WeekBars({ data, target, unit = 'kcal', onSelect, selected }) {
  const max = Math.max(target * 1.2, ...data.map((d) => d.value), 1);
  return (
    <div>
      <div className="relative flex h-44 items-end gap-2 sm:gap-3">
        <div className="pointer-events-none absolute inset-x-0 border-t border-dashed border-leaf-400" style={{ bottom: `${(target / max) * 100}%` }}>
          <span className="absolute -top-5 right-0 bg-white px-1 text-[10px] font-medium text-leaf-600">target ~{target}</span>
        </div>
        {data.map((d, i) => (
          <button
            key={d.label}
            type="button"
            onClick={() => onSelect?.(i)}
            className="group flex h-full flex-1 flex-col justify-end"
            aria-label={`${d.label}: ${d.value} ${unit}`}
          >
            <span className="mb-1 text-center text-[10px] muted opacity-0 group-hover:opacity-100">{d.value}</span>
            <div className={`w-full rounded-t-lg transition-all duration-500 ${selected === i ? 'bg-leaf-700' : 'bg-leaf-300 group-hover:bg-leaf-400'}`} style={{ height: `${(d.value / max) * 100}%` }} />
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-2 sm:gap-3">
        {data.map((d) => <span key={d.label} className="flex-1 text-center text-xs muted">{d.label.slice(0, 3)}</span>)}
      </div>
    </div>
  );
}
