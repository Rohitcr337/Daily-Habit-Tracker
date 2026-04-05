import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { getMonthDays, getMonthYear, getDateKey } from '../utils/dateHelpers';
import { CATEGORIES } from '../data/categories';

export const HeatmapCalendar = ({ 
  year, 
  month,
  onPrevMonth,
  onNextMonth,
  habits,
  completions,
  onDayClick
}) => {
  const [selectedDate, setSelectedDate] = useState(null);

  const monthDays = getMonthDays(year, month);
  const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const getCompletionPercentage = (date) => {
    if (!habits.length) return 0;
    
    const dateKey = getDateKey(date);
    const habitCompletions = completions[dateKey];
    
    if (!habitCompletions) return 0;
    
    const completed = Object.values(habitCompletions).filter(Boolean).length;
    return Math.round((completed / habits.length) * 100);
  };

  const getHeatmapColor = (percentage) => {
    if (percentage === 0) return 'bg-slate-200 dark:bg-slate-700';
    if (percentage < 50) return 'bg-amber-300 dark:bg-amber-700';
    if (percentage < 100) return 'bg-green-300 dark:bg-green-700';
    return 'bg-green-600 dark:bg-green-800';
  };

  const getCompletedHabitsForDay = (date) => {
    const dateKey = getDateKey(date);
    const habitCompletions = completions[dateKey] || {};
    
    return habits.filter(habit => habitCompletions[habit.id]).map(habit => {
      const categoryInfo = CATEGORIES[habit.category];
      return {
        ...habit,
        categoryInfo
      };
    });
  };

  return (
    <div className="space-y-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-sora font-bold text-xl text-slate-900 dark:text-white">
          {getMonthYear(new Date(year, month))}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={onPrevMonth}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={onNextMonth}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="glass-effect rounded-xl p-4">
        <div className="grid grid-cols-7 gap-2">
          {/* Day labels */}
          {dayLabels.map(day => (
            <div key={day} className="text-center text-xs font-semibold text-slate-600 dark:text-slate-400 py-2">
              {day}
            </div>
          ))}

          {/* Calendar days */}
          {monthDays.map((dayObj, idx) => {
            const percentage = getCompletionPercentage(dayObj.date);
            const heatmapColor = getHeatmapColor(percentage);
            const dateKey = getDateKey(dayObj.date);

            return (
              <button
                key={dateKey}
                onClick={() => {
                  setSelectedDate(dayObj.date);
                  onDayClick?.(dayObj.date);
                }}
                className={`
                  aspect-square rounded-lg transition-all-smooth flex items-center justify-center
                  text-sm font-semibold cursor-pointer relative
                  ${dayObj.isCurrentMonth ? heatmapColor : 'bg-slate-100 dark:bg-slate-800 opacity-50'}
                  hover:ring-2 ring-offset-2 dark:ring-offset-slate-950 ring-slate-400 dark:ring-slate-600
                  group
                `}
                title={`${dayObj.date.toDateString()}: ${percentage}% complete`}
              >
                <span className={dayObj.isCurrentMonth ? 'text-slate-900 dark:text-white' : 'text-slate-500'}>
                  {dayObj.date.getDate()}
                </span>
                {dayObj.isCurrentMonth && percentage > 0 && (
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-20 bg-white transition-opacity" />
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">Completion Rate:</p>
          <div className="flex gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-slate-200 dark:bg-slate-700 rounded" />
              <span className="text-xs text-slate-600 dark:text-slate-400">0%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-amber-300 dark:bg-amber-700 rounded" />
              <span className="text-xs text-slate-600 dark:text-slate-400">1-49%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-300 dark:bg-green-700 rounded" />
              <span className="text-xs text-slate-600 dark:text-slate-400">50-99%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-600 dark:bg-green-800 rounded" />
              <span className="text-xs text-slate-600 dark:text-slate-400">100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Day Detail Modal */}
      {selectedDate && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 md:p-0">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 max-w-sm w-full max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-sora font-bold text-lg">
                {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </h3>
              <button
                onClick={() => setSelectedDate(null)}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3">
              {getCompletedHabitsForDay(selectedDate).length > 0 ? (
                getCompletedHabitsForDay(selectedDate).map(habit => (
                  <div
                    key={habit.id}
                    className={`p-3 rounded-lg flex items-center gap-3 ${habit.categoryInfo.badge}`}
                  >
                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: habit.color }} />
                    <div>
                      <p className="font-semibold text-sm">{habit.name}</p>
                      <p className="text-xs opacity-75">{habit.categoryInfo.name}</p>
                    </div>
                    <span className="ml-auto text-lg">✓</span>
                  </div>
                ))
              ) : (
                <p className="text-center text-slate-500 dark:text-slate-400 py-6">
                  No habits completed this day
                </p>
              )}
            </div>

            <button
              onClick={() => setSelectedDate(null)}
              className="w-full mt-6 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-sm font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
