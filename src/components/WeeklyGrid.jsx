import { getDayName, getDateKey } from '../utils/dateHelpers';
import { CATEGORIES } from '../data/categories';

export const WeeklyGrid = ({ 
  weekDays, 
  habits, 
  isHabitCompletedOnDate,
  onToggleHabit
}) => {
  const today = new Date();

  const getStatus = (habitId, date) => {
    const completed = isHabitCompletedOnDate(habitId, date);
    if (completed) return 'done';

    const dateStart = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();

    if (dateStart > todayStart) return 'upcoming';
    return 'missed';
  };

  const getWeeklyPercentage = (habitId) => {
    const completedCount = weekDays.filter((date) => isHabitCompletedOnDate(habitId, date)).length;
    return Math.round((completedCount / weekDays.length) * 100);
  };

  return (
    <div className="w-full space-y-4">
      {habits.map(habit => {
        const categoryInfo = CATEGORIES[habit.category];
        const weeklyPercent = getWeeklyPercentage(habit.id);
        
        return (
          <div key={habit.id} className="space-y-2 glass-effect rounded-xl p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-sora font-semibold text-slate-900 dark:text-white">
                {habit.name}
              </h3>
              <div className="flex items-center gap-2">
                <span className={`text-sm px-3 py-1 rounded-full ${categoryInfo.badge}`}>
                  {categoryInfo.name}
                </span>
                <span className="text-sm px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                  {weeklyPercent}%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {weekDays.map((date, idx) => {
                const status = getStatus(habit.id, date);
                const dateKey = getDateKey(date);
                const dayName = getDayName(date);
                const isCompleted = status === 'done';
                const prevCompleted = idx > 0 ? isHabitCompletedOnDate(habit.id, weekDays[idx - 1]) : false;
                const nextCompleted = idx < weekDays.length - 1 ? isHabitCompletedOnDate(habit.id, weekDays[idx + 1]) : false;
                
                return (
                  <button
                    key={dateKey}
                    onClick={() => onToggleHabit(habit.id, date)}
                    className={`
                      p-3 rounded-lg transition-all-smooth flex flex-col items-center justify-center
                      aspect-square group cursor-pointer relative overflow-hidden
                      ${status === 'done'
                        ? `${categoryInfo.bgColor} text-white shadow-lg scale-105 animate-pop`
                        : status === 'missed'
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                        : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50'
                      }
                    `}
                    title={`${dayName} - ${status}`}
                  >
                    {isCompleted && prevCompleted && (
                      <div className="absolute left-0 right-1/2 top-1/2 h-1 -translate-y-1/2 bg-white/60" />
                    )}
                    {isCompleted && nextCompleted && (
                      <div className="absolute left-1/2 right-0 top-1/2 h-1 -translate-y-1/2 bg-white/60" />
                    )}
                    <span className="text-xs font-bold opacity-75">{dayName}</span>
                    <span className="text-lg">
                      {status === 'done' ? '✅' : status === 'missed' ? '⬜' : '🔵'}
                    </span>
                    {isCompleted && (
                      <div className="absolute inset-0 bg-white/20 group-hover:bg-white/30 transition-colors" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
