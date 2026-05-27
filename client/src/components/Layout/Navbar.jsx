import { useEffect, useState } from 'react';
import { LogOut, Moon, Sun, User as UserIcon } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center gap-2.5 hover:scale-105 transition-transform duration-300 cursor-pointer">
            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-900/30 overflow-hidden shadow-sm">
              <img src="/logo.png" alt="TodoBuddy Logo" className="h-full w-full object-contain" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-slate-800 dark:text-slate-100 font-heading">
              Todo<span className="text-primary-500">Buddy</span>
            </span>
          </div>

          {/* Controls & Profile */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all duration-200"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Profile Dropdown & Logout */}
            {user && (
              <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
                <div className="flex flex-col text-right hidden sm:flex">
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {user.name}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                    {user.email}
                  </span>
                </div>
                <div className="h-9 w-9 rounded-xl bg-primary-50 dark:bg-primary-950/30 border border-primary-200/50 dark:border-primary-900/50 flex items-center justify-center text-primary-500 dark:text-primary-400">
                  <UserIcon className="h-5 w-5" />
                </div>
                <button
                  onClick={logout}
                  className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all duration-200"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
