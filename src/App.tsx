import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import BalanceChart from './components/BalanceChart';
import SpendingChart from './components/SpendingChart';
import TransactionTable from './components/TransactionTable';
import InsightsPanel from './components/InsightsPanel';

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6 lg:space-y-8">
          {/* Summary Cards */}
          <section className="animate-fadeIn">
            <SummaryCards />
          </section>

          {/* Charts Row */}
          <section className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-6 animate-fadeIn" style={{ animationDelay: '100ms' }}>
            <div className="lg:col-span-3">
              <BalanceChart />
            </div>
            <div className="lg:col-span-2">
              <SpendingChart />
            </div>
          </section>

          {/* Insights */}
          <section className="animate-fadeIn" style={{ animationDelay: '200ms' }}>
            <InsightsPanel />
          </section>

          {/* Transactions */}
          <section className="animate-fadeIn" style={{ animationDelay: '300ms' }}>
            <TransactionTable />
          </section>

          {/* Footer */}
          <footer className="text-center py-8 border-t border-slate-200/50 dark:border-slate-800/50">
            <p className="text-xs text-slate-400 dark:text-slate-600">
              FinTrack Dashboard • Built with React, Tailwind CSS & Recharts
            </p>
          </footer>
        </main>
      </div>
    </AppProvider>
  );
}
