import { Link } from 'react-router-dom';

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="50 AI Healthy Meal Planner home">
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill={light ? '#dcf1e1' : '#1f603c'} />
        <path d="M20 40c0-12 9-20 24-22-1 15-9 24-21 24" fill={light ? '#277849' : '#8dcea3'} />
        <path d="M21 43c5-7 11-12 19-17" stroke={light ? '#0b2317' : '#fbf8f1'} strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
      <span className="leading-tight">
        <span className={`block font-display text-[15px] font-semibold ${light ? 'text-white' : 'text-leaf-900'}`}>50 AI</span>
        <span className={`block text-[11px] font-medium ${light ? 'text-leaf-200' : 'text-leaf-700'}`}>Healthy Meal Planner</span>
      </span>
    </Link>
  );
}
