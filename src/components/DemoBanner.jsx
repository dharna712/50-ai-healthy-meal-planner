import { Info, Sparkles } from 'lucide-react';

/** Honest label for where a plan came from. */
export function SourceBadge({ source }) {
  return source === 'demo' ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900"><Info className="h-3.5 w-3.5" />Demo data</span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-leaf-100 px-2.5 py-1 text-xs font-semibold text-leaf-800"><Sparkles className="h-3.5 w-3.5" />AI-generated</span>
  );
}

export default function DemoBanner() {
  return (
    <div className="no-print flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
      <Info className="mt-0.5 h-5 w-5 shrink-0" />
      <div>
        <p className="font-semibold">Demo mode — this plan is sample data, not AI-generated.</p>
        <p className="mt-0.5 text-amber-900/80">
          The AI service isn’t connected on this site yet, so we built this plan from our curated meal library using your diet type, allergies and dislikes.
          The site owner can enable real AI plans by adding a <code className="rounded bg-amber-100 px-1">GEMINI_API_KEY</code> in Netlify (see README).
        </p>
      </div>
    </div>
  );
}
