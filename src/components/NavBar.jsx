import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, BarChart3, Settings, TrendingUp, Moon, Sun } from 'lucide-react';

export const NavBar = ({ darkMode, onToggleDarkMode }) => {
  const location = useLocation();
  
  const navItems = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/weekly', icon: Calendar, label: 'Weekly' },
    { path: '/history', icon: TrendingUp, label: 'History' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex fixed left-0 top-0 h-screen w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex-col p-6 transition-colors duration-200">
        <div className="mb-8">
          <h1 className="font-sora font-bold text-2xl bg-gradient-to-r from-emerald-500 to-violet-600 bg-clip-text text-transparent">
            HabitFlow
          </h1>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all-smooth ${
                isActive(path)
                  ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon size={20} />
              <span className="text-sm">{label}</span>
            </Link>
          ))}
        </nav>

        <button
          onClick={onToggleDarkMode}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          <span className="text-sm">{darkMode ? 'Light' : 'Dark'}</span>
        </button>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="flex justify-around items-center h-20 max-w-md mx-auto">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                isActive(path)
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
              title={label}
            >
              <Icon size={24} />
              <span className="text-xs mt-1">{label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Spacer for desktop sidebar */}
      <div className="hidden md:block w-64" />
    </>
  );
};
