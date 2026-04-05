import { useState } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import { HabitCard } from '../components/HabitCard';
import { ProgressRing } from '../components/ProgressRing';
import { StatsCard } from '../components/StatsCard';
import { MotivationalQuote } from '../components/MotivationalQuote';
import { HabitModal } from '../components/HabitModal';
import { getDateKey } from '../utils/dateHelpers';

export const Home = ({ habits, completions, onToggleHabit, onAddHabit, onUpdateHabit, onDeleteHabit, getHabitStreak, getHabitConsistency }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);

  const today = new Date();
  const todayKey = getDateKey(today);

  // Calculate today's completion
  const todayCompletions = completions[todayKey] || {};
  const completedToday = Object.values(todayCompletions).filter(Boolean).length;
  const todayPercentage = habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;

  // Calculate stats
  const allStreaks = habits.map(h => getHabitStreak(h.id).current);
  const bestStreak = Math.max(...allStreaks, 0);
  const avgConsistency = habits.length > 0 
    ? Math.round(habits.reduce((sum, h) => sum + getHabitConsistency(h.id), 0) / habits.length)
    : 0;

  const handleSaveHabit = (habitData) => {
    if (editingHabit?.id) {
      onUpdateHabit(editingHabit.id, habitData);
    } else {
      onAddHabit(habitData);
    }
    setEditingHabit(null);
    setShowModal(false);
  };

  return (
    <div className="pb-28 md:pb-0">
      <div className="space-y-6 md:space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="font-sora font-bold text-3xl md:text-4xl text-slate-900 dark:text-white">
            Welcome Back!
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            {today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Motivational Quote */}
        <MotivationalQuote />

        {/* Progress Ring */}
        {habits.length > 0 && (
          <div className="glass-effect rounded-2xl p-6 flex justify-center">
            <ProgressRing percentage={todayPercentage} />
          </div>
        )}

        {/* Stats Cards */}
        {habits.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <StatsCard
              title="Total Habits"
              value={habits.length}
              color="emerald"
            />
            <StatsCard
              title="Best Streak"
              value={bestStreak}
              suffix="days"
              color="amber"
            />
            <StatsCard
              title="Avg Consistency"
              value={avgConsistency}
              suffix="%"
              color="violet"
            />
            <StatsCard
              title="Today Done"
              value={completedToday}
              suffix={`/${habits.length}`}
              color="pink"
            />
          </div>
        )}

        {/* Today's Habits */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-sora font-bold text-xl text-slate-900 dark:text-white">
              Today's Habits
            </h2>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors font-semibold text-sm"
            >
              <Plus size={18} />
              Add Habit
            </button>
          </div>

          {habits.length === 0 ? (
            <div className="glass-effect rounded-2xl p-12 text-center">
              <div className="flex justify-center mb-4">
                <div className="text-5xl">📝</div>
              </div>
              <h3 className="font-sora font-bold text-lg text-slate-900 dark:text-white mb-2">
                No habits yet
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Start building better habits by creating your first one!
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {habits.map(habit => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  isCompleted={todayCompletions[habit.id] || false}
                  onToggle={() => onToggleHabit(habit.id, today)}
                  onEdit={() => {
                    setEditingHabit(habit);
                    setShowModal(true);
                  }}
                  onDelete={onDeleteHabit}
                  streak={getHabitStreak(habit.id)}
                  showStreak
                />
              ))}
            </div>
          )}
        </div>

        {/* Add Habit Modal */}
        {showModal && (
          <HabitModal
            habit={editingHabit}
            onSave={handleSaveHabit}
            onDelete={onDeleteHabit}
            onClose={() => {
              setShowModal(false);
              setEditingHabit(null);
            }}
          />
        )}
      </div>
    </div>
  );
};
