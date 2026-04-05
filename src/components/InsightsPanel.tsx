import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import {
  TrendingUp,
  TrendingDown,
  Target,
  BarChart3,
  Lightbulb,
  AlertTriangle,
} from 'lucide-react';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

interface InsightCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
  trend?: 'up' | 'down' | 'neutral';
  color: string;
}

function InsightCard({ icon, title, value, description, trend, color }: InsightCardProps) {
  return (
    <div className="group flex items-start gap-4 p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-700/30 hover:border-slate-200 dark:hover:border-slate-600/50 transition-all duration-200">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{title}</p>
          {trend && (
            <span className={`${trend === 'up' ? 'text-emerald-500' : trend === 'down' ? 'text-rose-500' : 'text-slate-400'}`}>
              {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : trend === 'down' ? <TrendingDown className="w-3 h-3" /> : null}
            </span>
          )}
        </div>
        <p className="text-lg font-bold text-slate-900 dark:text-white">{value}</p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{description}</p>
      </div>
    </div>
  );
}

export default function InsightsPanel() {
  const { state, totalIncome, totalExpenses } = useApp();

  const insights = useMemo(() => {
    const transactions = state.transactions;
    if (transactions.length === 0) return null;

    // Highest spending category
    const categorySpend: Record<string, number> = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categorySpend[t.category] = (categorySpend[t.category] || 0) + t.amount;
      });

    const sortedCategories = Object.entries(categorySpend).sort((a, b) => b[1] - a[1]);
    const topCategory = sortedCategories[0] || ['None', 0];
    const topCategoryPercent = totalExpenses > 0
      ? ((topCategory[1] / totalExpenses) * 100).toFixed(1)
      : '0';

    // Monthly comparison
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const prevMonth = now.getMonth() === 0
      ? `${now.getFullYear() - 1}-12`
      : `${now.getFullYear()}-${String(now.getMonth()).padStart(2, '0')}`;

    const currentMonthExpenses = transactions
      .filter(t => t.type === 'expense' && t.date.startsWith(currentMonth))
      .reduce((s, t) => s + t.amount, 0);

    const prevMonthExpenses = transactions
      .filter(t => t.type === 'expense' && t.date.startsWith(prevMonth))
      .reduce((s, t) => s + t.amount, 0);

    const monthlyChange = prevMonthExpenses > 0
      ? ((currentMonthExpenses - prevMonthExpenses) / prevMonthExpenses) * 100
      : 0;

    // Savings rate
    const savingsRate = totalIncome > 0
      ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1)
      : '0';

    // Average transaction
    const avgExpense = transactions.filter(t => t.type === 'expense').length > 0
      ? totalExpenses / transactions.filter(t => t.type === 'expense').length
      : 0;

    // Largest single expense
    const largestExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((max, t) => t.amount > max.amount ? t : max, { amount: 0, description: 'None', category: '' } as any);

    // Income sources
    const incomeSources = new Set(transactions.filter(t => t.type === 'income').map(t => t.category)).size;

    return {
      topCategory: topCategory[0],
      topCategoryAmount: topCategory[1],
      topCategoryPercent,
      monthlyChange,
      currentMonthExpenses,
      prevMonthExpenses,
      savingsRate: parseFloat(savingsRate),
      avgExpense,
      largestExpense,
      incomeSources,
    };
  }, [state.transactions, totalIncome, totalExpenses]);

  if (!insights) {
    return (
      <div className="rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/50 p-6">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Financial Insights</h3>
        <div className="h-32 flex items-center justify-center text-slate-400 dark:text-slate-500">
          Not enough data for insights
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/50 p-5 lg:p-6" id="insights-section">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">Financial Insights</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">AI-powered analysis of your finances</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <InsightCard
          icon={<Target className="w-5 h-5 text-white" />}
          title="Top Spending Category"
          value={insights.topCategory as string}
          description={`${insights.topCategoryPercent}% of total expenses (${formatCurrency(insights.topCategoryAmount as number)})`}
          trend="down"
          color="bg-gradient-to-br from-rose-500 to-pink-600"
        />

        <InsightCard
          icon={<BarChart3 className="w-5 h-5 text-white" />}
          title="Monthly Change"
          value={`${insights.monthlyChange >= 0 ? '+' : ''}${insights.monthlyChange.toFixed(1)}%`}
          description={`${insights.monthlyChange >= 0 ? 'Spending increased' : 'Spending decreased'} vs last month`}
          trend={insights.monthlyChange <= 0 ? 'up' : 'down'}
          color="bg-gradient-to-br from-amber-500 to-orange-600"
        />

        <InsightCard
          icon={<Lightbulb className="w-5 h-5 text-white" />}
          title="Savings Rate"
          value={`${insights.savingsRate}%`}
          description={
            insights.savingsRate >= 20
              ? 'Great! You\'re saving well above average'
              : insights.savingsRate >= 10
              ? 'Good progress, aim for 20%+'
              : 'Consider reducing discretionary spending'
          }
          trend={insights.savingsRate >= 15 ? 'up' : 'down'}
          color="bg-gradient-to-br from-emerald-500 to-teal-600"
        />

        <InsightCard
          icon={<AlertTriangle className="w-5 h-5 text-white" />}
          title="Avg. Expense"
          value={formatCurrency(insights.avgExpense)}
          description={`Largest: ${insights.largestExpense.description} (${formatCurrency(insights.largestExpense.amount)})`}
          trend="neutral"
          color="bg-gradient-to-br from-violet-500 to-indigo-600"
        />
      </div>

      {/* Financial Tip */}
      <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-violet-500/5 to-indigo-500/5 dark:from-violet-500/10 dark:to-indigo-500/10 border border-violet-200/30 dark:border-violet-800/30">
        <div className="flex items-start gap-3">
          <span className="text-lg">💡</span>
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Quick Tip
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              {insights.savingsRate >= 20
                ? `You're doing great with a ${insights.savingsRate}% savings rate! Consider investing the surplus for long-term growth.`
                : insights.savingsRate >= 10
                ? `Your ${insights.topCategory} spending is ${insights.topCategoryPercent}% of expenses. Small reductions here could boost your savings.`
                : `Focus on reducing ${insights.topCategory} spending (currently ${insights.topCategoryPercent}% of expenses) to improve your financial health.`
              }
              {` You have ${insights.incomeSources} income source${insights.incomeSources > 1 ? 's' : ''} — diversifying income streams can improve financial stability.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
