import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { getDateKey } from '../utils/dateHelpers';

export const Analytics = ({ habits, completions, getHabitStreak }) => {
  const getLast4WeeksData = () => {
    const data = [];
    const today = new Date();

    for (let weekOffset = 3; weekOffset >= 0; weekOffset--) {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - (weekOffset * 7));
      
      let weekTotalCompletions = 0;
      let weekPossibleCompletions = habits.length * 7;

      for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
        const date = new Date(weekStart);
        date.setDate(weekStart.getDate() + dayOffset);
        const dateKey = getDateKey(date);
        const dayCompletions = completions[dateKey] || {};
        weekTotalCompletions += Object.values(dayCompletions).filter(Boolean).length;
      }

      data.push({
        week: `Week ${4 - weekOffset}`,
        completion: weekPossibleCompletions > 0 
          ? Math.round((weekTotalCompletions / weekPossibleCompletions) * 100) 
          : 0
      });
    }

    return data;
  };

  const getBestPerformingHabitsData = () => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    return habits
      .map(habit => {
        let completedDays = 0;
        let totalDays = 0;

        // Count days in current month
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        
        for (let day = 1; day <= daysInMonth; day++) {
          const date = new Date(currentYear, currentMonth, day);
          if (date <= new Date()) {
            totalDays++;
            const dateKey = getDateKey(date);
            if (completions[dateKey]?.[habit.id]) {
              completedDays++;
            }
          }
        }

        return {
          name: habit.name.length > 12 ? habit.name.substring(0, 12) + '...' : habit.name,
          fullName: habit.name,
          completion: totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0,
          color: habit.color
        };
      })
      .sort((a, b) => b.completion - a.completion)
      .slice(0, 5);
  };

  const getStreakLeaderboard = () => {
    return habits
      .map(habit => {
        const streak = getHabitStreak(habit.id);
        return {
          ...habit,
          currentStreak: streak.current,
          bestStreak: streak.best
        };
      })
      .sort((a, b) => b.currentStreak - a.currentStreak);
  };

  const lineData = getLast4WeeksData();
  const barData = getBestPerformingHabitsData();
  const streakLeaderboard = getStreakLeaderboard();

  if (habits.length === 0) {
    return (
      <div className="pb-28 md:pb-0">
        <div className="glass-effect rounded-2xl p-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="text-5xl">📊</div>
          </div>
          <h3 className="font-sora font-bold text-lg text-slate-900 dark:text-white mb-2">
            No data to analyze
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Create and track habits to unlock powerful insights!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-28 md:pb-0">
      <div className="space-y-6 md:space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="font-sora font-bold text-3xl md:text-4xl text-slate-900 dark:text-white">
            Analytics
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Track your performance and consistency insights
          </p>
        </div>

        {/* Line Chart - Last 4 Weeks */}
        <div className="glass-effect rounded-xl p-6">
          <h3 className="font-sora font-semibold text-lg text-slate-900 dark:text-white mb-4">
            4-Week Completion Trend
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#64748b" opacity={0.2} />
                <XAxis dataKey="week" stroke="#64748b" />
                <YAxis stroke="#64748b" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: 'none',
                    borderRadius: '8px',
                    color: 'white'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="completion"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ fill: '#10b981', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, stroke: '#10b981', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart - Best Performing Habits */}
        <div className="glass-effect rounded-xl p-6">
          <h3 className="font-sora font-semibold text-lg text-slate-900 dark:text-white mb-4">
            Best Performing Habits (This Month)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#64748b" opacity={0.2} />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" domain={[0, 100]} />
                <Tooltip
                  formatter={(value) => [`${value}%`, 'Completion']}
                  labelFormatter={(label) => {
                    const item = barData.find(d => d.name === label);
                    return item?.fullName || label;
                  }}
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: 'none',
                    borderRadius: '8px',
                    color: 'white'
                  }}
                />
                <Bar dataKey="completion" radius={[8, 8, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Streak Leaderboard */}
        <div className="glass-effect rounded-xl p-6">
          <h3 className="font-sora font-semibold text-lg text-slate-900 dark:text-white mb-4">
            Streak Leaderboard
          </h3>
          <div className="space-y-3">
            {streakLeaderboard.map((habit, index) => (
              <div
                key={habit.id}
                className="flex items-center gap-4 p-4 rounded-lg bg-slate-100 dark:bg-slate-800"
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-sm">
                  {index + 1}
                </div>
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: habit.color }}
                />
                <div className="flex-1">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {habit.name}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Best: {habit.bestStreak} days
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-amber-500">
                    🔥 {habit.currentStreak}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    current
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
