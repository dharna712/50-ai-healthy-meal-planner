import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-7xl font-semibold text-leaf-200">404</p>
      <h1 className="mt-4 text-2xl font-semibold">This page isn’t on the menu</h1>
      <p className="mt-2 muted">The link may be broken or the page may have moved.</p>
      <Link to="/" className="btn-primary mt-6">Back to home</Link>
    </div>
  );
}
