import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export const ProgressRing = ({ percentage, habitName }) => {
  const data = [
    { name: 'complete', value: percentage },
    { name: 'incomplete', value: 100 - percentage }
  ];

  const COLORS = ['#10b981', '#e5e7eb'];

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-40 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              startAngle={90}
              endAngle={450}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="text-center">
        <p className="text-4xl font-sora font-bold text-slate-900 dark:text-white">
          {percentage}%
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
          Today's Progress
        </p>
      </div>
    </div>
  );
};
