import { useApp } from '../context/AppContext';
import {
  Moon,
  Sun,
  Wallet,
  User,
} from 'lucide-react';

export default function Header() {
  const { state, dispatch } = useApp();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-slate-900/70 border-b border-slate-200/50 dark:border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400 bg-clip-text text-transparent">
                FinTrack
              </h1>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium tracking-wider uppercase -mt-0.5">
                Finance Dashboard
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            {/* User Badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <User className="w-3.5 h-3.5 text-violet-500" />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                User
              </span>
            </div>

            {/* Dark mode toggle */}
            <button
              onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-violet-400 dark:hover:border-violet-500 transition-all hover:shadow-md hover:shadow-violet-500/10 cursor-pointer"
              id="dark-mode-toggle"
              aria-label="Toggle dark mode"
            >
              {state.darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
