import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

const COLORS = [
  '#8b5cf6', '#6366f1', '#3b82f6', '#06b6d4', '#14b8a6',
  '#10b981', '#22c55e', '#eab308', '#f97316', '#ef4444',
  '#ec4899', '#d946ef', '#a855f7', '#64748b',
];

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function SpendingChart() {
  const { state } = useApp();

  const data = useMemo(() => {
    const categoryTotals: Record<string, number> = {};

    state.transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
      });

    return Object.entries(categoryTotals)
      .map(([name, value]) => ({ name, value: Math.round(value) }))
      .sort((a, b) => b.value - a.value);
  }, [state.transactions]);

  const totalExpenses = data.reduce((sum, item) => sum + item.value, 0);

  if (data.length === 0) {
    return (
      <div className="rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/50 p-6">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Spending by Category</h3>
        <div className="h-64 flex items-center justify-center text-slate-400 dark:text-slate-500">
          No expense data
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/50 p-5 lg:p-6" id="spending-chart">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">Spending by Category</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Where your money goes</p>
      </div>
      <div className="flex flex-col lg:flex-row items-center gap-4">
        <div className="w-44 h-44 lg:w-48 lg:h-48 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart width={200} height={200}>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {data.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '10px 14px',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                }}
                labelStyle={{ color: '#94a3b8', fontSize: 12 }}
                itemStyle={{ color: '#fff', fontSize: 13 }}
                //eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(value: any) => [formatCurrency(Number(value)), '']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 w-full space-y-2 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
          {data.slice(0, 6).map((item, index) => {
            const percentage = ((item.value / totalExpenses) * 100).toFixed(1);
            return (
              <div key={item.name} className="flex items-center gap-3 group">
                <div
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">
                      {item.name}
                    </span>
                    <span className="text-xs font-semibold text-slate-900 dark:text-white ml-2">
                      {percentage}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-700/50 rounded-full mt-1 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: COLORS[index % COLORS.length],
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
