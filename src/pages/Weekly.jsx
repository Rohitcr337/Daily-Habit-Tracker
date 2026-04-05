import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { getWeekDays, startOfWeek, getDateKey, formatDate } from '../utils/dateHelpers';
import { WeeklyGrid } from '../components/WeeklyGrid';
import { HabitModal } from '../components/HabitModal';
import { getCompletionPercentage } from '../utils/streakCalculator';

export const Weekly = ({ habits, completions, onToggleHabit, onAddHabit, isHabitCompletedOnDate }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showModal, setShowModal] = useState(false);

  const weekStart = startOfWeek(currentDate);
  const weekDays = getWeekDays(weekStart);

  const goToPreviousWeek = () => {
    const prev = new Date(currentDate);
    prev.setDate(prev.getDate() - 7);
    setCurrentDate(prev);
  };

  const goToNextWeek = () => {
    const next = new Date(currentDate);
    next.setDate(next.getDate() + 7);
    setCurrentDate(next);
  };

  const goToCurrentWeek = () => {
    setCurrentDate(new Date());
  };

  const handleAddHabit = (habitData) => {
    onAddHabit(habitData);
    setShowModal(false);
  };

  const getWeeklyPercentage = () => {
    if (habits.length === 0) return 0;
    return Math.round(
      habits.reduce((sum, habit) => {
        return sum + getCompletionPercentage(weekDays, completions, habit.id);
      }, 0) / habits.length
    );
  };

  const weeklyPercentage = getWeeklyPercentage();

  return (
    <div className="pb-28 md:pb-0">
      <div className="space-y-6 md:space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="font-sora font-bold text-3xl md:text-4xl text-slate-900 dark:text-white">
            Weekly Tracker
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            {formatDate(weekStart, 'MMM d')} - {formatDate(weekDays[6], 'MMM d, yyyy')}
          </p>
        </div>

        {/* Week Navigation */}
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={goToPreviousWeek}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={goToCurrentWeek}
            className="px-6 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors font-semibold text-sm"
          >
            Today
          </button>

          <button
            onClick={goToNextWeek}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Weekly Stats */}
        {habits.length > 0 && (
          <div className="glass-effect rounded-xl p-6">
            <h3 className="font-sora font-semibold text-slate-900 dark:text-white mb-4">
              Weekly Completion
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Overall Progress</span>
                <span className="font-bold text-lg text-slate-900 dark:text-white">{weeklyPercentage}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500 rounded-full"
                  style={{ width: `${weeklyPercentage}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Weekly Grid */}
        {habits.length === 0 ? (
          <div className="glass-effect rounded-2xl p-12 text-center">
            <div className="flex justify-center mb-4">
              <div className="text-5xl">📅</div>
            </div>
            <h3 className="font-sora font-bold text-lg text-slate-900 dark:text-white mb-2">
              No habits to track
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Create a habit to start tracking your weekly progress!
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="px-6 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors font-semibold inline-flex items-center gap-2"
            >
              <Plus size={18} />
              Create First Habit
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <WeeklyGrid
              weekDays={weekDays}
              habits={habits}
              isHabitCompletedOnDate={isHabitCompletedOnDate}
              onToggleHabit={onToggleHabit}
            />

            {/* Add Habit Button */}
            <button
              onClick={() => setShowModal(true)}
              className="w-full py-3 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-emerald-500 dark:hover:border-emerald-500 text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-semibold flex items-center justify-center gap-2"
            >
              <Plus size={20} />
              Add New Habit
            </button>
          </div>
        )}

        {/* Add Habit Modal */}
        {showModal && (
          <HabitModal
            onSave={handleAddHabit}
            onClose={() => setShowModal(false)}
          />
        )}
      </div>
    </div>
  );
};
