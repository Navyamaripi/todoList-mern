import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 text-center">
      <div className="p-4 rounded-3xl bg-primary-50 dark:bg-primary-950/20 text-primary-500 mb-6 border border-primary-100 dark:border-primary-900/50">
        <Compass className="h-16 w-16 animate-pulse text-primary-500" />
      </div>
      <h1 className="text-6xl font-extrabold text-slate-800 dark:text-slate-50 font-heading">
        404
      </h1>
      <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-300 mt-2 font-heading">
        Page Not Found
      </h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-sm leading-relaxed">
        The destination you are trying to reach doesn't exist or has been shifted elsewhere. Let's redirect you home!
      </p>
      <Link
        to="/dashboard"
        className="primary-gradient flex items-center justify-center gap-2 rounded-xl py-3 px-6 text-sm font-semibold text-white hover:shadow-lg hover:shadow-primary-500/25 active:scale-95 transition-all duration-200 mt-8"
      >
        <Home className="h-4 w-4" />
        <span>Return Dashboard</span>
      </Link>
    </div>
  );
}
