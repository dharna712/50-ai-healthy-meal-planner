import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/planner', label: 'Meal Planner' },
  { to: '/explore', label: 'Explore Meals' },
  { to: '/nutrition', label: 'Nutrition' },
  { to: '/profile', label: 'My Plans' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);

  const linkClass = ({ isActive }) =>
    `rounded-full px-3 py-2 text-sm font-medium transition-colors ${isActive ? 'bg-mint text-leaf-800' : 'text-leaf-900/70 hover:text-leaf-900'}`;

  return (
    <header className="no-print sticky top-0 z-40 border-b border-leaf-100/80 bg-cream/90 backdrop-blur">
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />
        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>{l.label}</NavLink>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link to="/planner" className="btn-primary hidden sm:inline-flex">Get Started</Link>
          <button className="btn-ghost lg:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-leaf-100 bg-cream lg:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>{l.label}</NavLink>
            ))}
            <Link to="/planner" className="btn-primary mt-2">Get Started</Link>
          </div>
        </div>
      )}
    </header>
  );
}
