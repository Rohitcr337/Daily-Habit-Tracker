import { TrendingUp } from 'lucide-react';

export const StatsCard = ({ 
  title, 
  value, 
  icon: Icon = TrendingUp,
  color = 'emerald',
  suffix = '',
  subtitle = ''
}) => {
  const colorMap = {
    emerald: 'from-emerald-500 to-teal-600 bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 dark:text-emerald-400',
    violet: 'from-violet-500 to-purple-600 bg-violet-50 dark:bg-violet-900/10 text-violet-600 dark:text-violet-400',
    amber: 'from-amber-500 to-orange-600 bg-amber-50 dark:bg-amber-900/10 text-amber-600 dark:text-amber-400',
    pink: 'from-pink-500 to-rose-600 bg-pink-50 dark:bg-pink-900/10 text-pink-600 dark:text-pink-400',
    blue: 'from-blue-500 to-cyan-600 bg-blue-50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400',
  };

  const colorClasses = colorMap[color] || colorMap.emerald;

  return (
    <div className="glass-effect rounded-xl p-5 hover:scale-105 transition-transform duration-300">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-3 rounded-lg ${colorClasses}`}>
          <Icon size={20} />
        </div>
      </div>
      
      <h3 className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-2">
        {title}
      </h3>
      
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-sora font-bold text-slate-900 dark:text-white">
          {value}
        </span>
        {suffix && (
          <span className="text-lg text-slate-500 dark:text-slate-400">
            {suffix}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
};
