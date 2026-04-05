import { useState } from 'react';
import { Plus } from 'lucide-react';
import { HeatmapCalendar } from '../components/HeatmapCalendar';
import { HabitModal } from '../components/HabitModal';

export const History = ({ habits, completions, onAddHabit, getHabitConsistency }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showModal, setShowModal] = useState(false);

  const handlePrevMonth = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() - 1);
      return newDate;
    });
  };

  const handleNextMonth = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() + 1);
      return newDate;
    });
  };

  const handleAddHabit = (habitData) => {
    onAddHabit(habitData);
    setShowModal(false);
  };

  return (
    <div className="pb-28 md:pb-0">
      <div className="space-y-6 md:space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="font-sora font-bold text-3xl md:text-4xl text-slate-900 dark:text-white">
            Consistency History
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            View your monthly completion heatmap and consistency patterns
          </p>
        </div>

        {/* Heatmap Calendar */}
        {habits.length === 0 ? (
          <div className="glass-effect rounded-2xl p-12 text-center">
            <div className="flex justify-center mb-4">
              <div className="text-5xl">🔥</div>
            </div>
            <h3 className="font-sora font-bold text-lg text-slate-900 dark:text-white mb-2">
              No habits yet
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Create a habit to start building your consistency history!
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
          <>
            <HeatmapCalendar
              year={currentDate.getFullYear()}
              month={currentDate.getMonth()}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
              habits={habits}
              completions={completions}
            />

            <div className="glass-effect rounded-xl p-6">
              <h3 className="font-sora font-semibold text-lg text-slate-900 dark:text-white mb-4">
                Consistency Score by Habit
              </h3>
              <div className="space-y-3">
                {habits.map((habit) => {
                  const score = getHabitConsistency(habit.id);
                  return (
                    <div key={habit.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: habit.color }} />
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">{habit.name}</span>
                        </div>
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{score}%</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full transition-all duration-500"
                          style={{ width: `${score}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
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
