import { useApp } from '../context/AppContext';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

interface CardData {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend: string;
  trendUp: boolean;
  gradient: string;
  shadowColor: string;
  iconBg: string;
}

export default function SummaryCards() {
  const { totalBalance, totalIncome, totalExpenses } = useApp();

  const cards: CardData[] = [
    {
      title: 'Total Balance',
      value: formatCurrency(totalBalance),
      icon: <Wallet className="w-5 h-5 text-white" />,
      trend: totalBalance >= 0 ? '+12.5%' : '-8.3%',
      trendUp: totalBalance >= 0,
      gradient: 'from-violet-500 to-indigo-600',
      shadowColor: 'shadow-violet-500/20',
      iconBg: 'bg-gradient-to-br from-violet-500 to-indigo-600',
    },
    {
      title: 'Total Income',
      value: formatCurrency(totalIncome),
      icon: <TrendingUp className="w-5 h-5 text-white" />,
      trend: '+8.2%',
      trendUp: true,
      gradient: 'from-emerald-500 to-teal-600',
      shadowColor: 'shadow-emerald-500/20',
      iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600',
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(totalExpenses),
      icon: <TrendingDown className="w-5 h-5 text-white" />,
      trend: '-3.1%',
      trendUp: false,
      gradient: 'from-rose-500 to-pink-600',
      shadowColor: 'shadow-rose-500/20',
      iconBg: 'bg-gradient-to-br from-rose-500 to-pink-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6" id="summary-cards">
      {cards.map((card, index) => (
        <div
          key={card.title}
          className={`group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/50 p-5 lg:p-6 hover:shadow-xl ${card.shadowColor} transition-all duration-300 hover:-translate-y-1`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          {/* Decorative gradient blob */}
          <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${card.gradient} opacity-[0.07] group-hover:opacity-[0.12] transition-opacity duration-300`} />

          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${card.iconBg} flex items-center justify-center shadow-lg ${card.shadowColor}`}>
                {card.icon}
              </div>
              <div className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                card.trendUp 
                  ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50' 
                  : 'text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50'
              }`}>
                {card.trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {card.trend}
              </div>
            </div>

            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
              {card.title}
            </p>
            <p className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {card.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
