import { CATEGORIES } from '../data/categories';
import { Trash2, Edit2 } from 'lucide-react';

export const HabitCard = ({ 
  habit, 
  isCompleted, 
  onToggle, 
  onEdit, 
  onDelete,
  streak = { current: 0, best: 0 },
  showStreak = true,
  size = 'default'
}) => {
  const categoryInfo = CATEGORIES[habit.category];
  
  const sizeClasses = size === 'small' ? 'p-3' : 'p-4 md:p-6';
  const textSizeClasses = size === 'small' ? 'text-sm' : 'text-base';
  
  return (
    <div className={`
      relative group ${sizeClasses} rounded-xl transition-all-smooth
      ${isCompleted 
        ? `${categoryInfo.bgColor} shadow-lg scale-100` 
        : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
      }
    `}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div 
              className={`w-3 h-3 rounded-full flex-shrink-0 ${categoryInfo.bgColor}`}
            />
            <h3 className={`font-sora font-semibold ${textSizeClasses} ${
              isCompleted ? 'text-white line-through opacity-75' : 'text-slate-900 dark:text-white'
            }`}>
              {habit.name}
            </h3>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-2">
            <span className={`inline-block text-xs px-2 py-1 rounded-full ${categoryInfo.badge}`}>
              {categoryInfo.name}
            </span>
            {showStreak && streak.current > 0 && (
              <span className="inline-block text-xs px-2 py-1 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 font-semibold">
                🔥 {streak.current} day
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {onEdit && (
            <button
              onClick={() => onEdit(habit)}
              className="p-2 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
              title="Edit habit"
            >
              <Edit2 size={16} />
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(habit.id)}
              className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-700 dark:text-red-400 transition-colors"
              title="Delete habit"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>

      {onToggle && (
        <button
          onClick={() => onToggle(habit.id)}
          className={`absolute right-4 bottom-4 w-8 h-8 rounded-full transition-all-smooth flex items-center justify-center text-xl ${
            isCompleted
              ? 'bg-white/30 hover:bg-white/40 shadow-lg'
              : 'bg-white/10 hover:bg-white/20'
          }`}
          title={isCompleted ? 'Mark incomplete' : 'Mark complete'}
        >
          {isCompleted ? '✓' : '○'}
        </button>
      )}
    </div>
  );
};
