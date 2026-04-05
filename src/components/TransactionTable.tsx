import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { categories } from '../data/mockData';
import type { Category, TransactionType } from '../types';
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Download,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const categoryIcons: Record<string, string> = {
  'Salary': '💰', 'Freelance': '💻', 'Investments': '📈', 'Gifts': '🎁',
  'Food & Dining': '🍕', 'Shopping': '🛍️', 'Transportation': '🚗',
  'Entertainment': '🎬', 'Healthcare': '💊', 'Utilities': '⚡',
  'Rent': '🏠', 'Education': '📚', 'Travel': '✈️', 'Other': '📦',
};

export default function TransactionTable() {
  const { state, dispatch, filteredTransactions } = useApp();
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(0);
  const pageSize = 10;

  const paged = filteredTransactions.slice(page * pageSize, (page + 1) * pageSize);
  const totalPages = Math.ceil(filteredTransactions.length / pageSize);

  const handleSort = (field: 'date' | 'amount') => {
    const direction =
      state.filters.sortField === field && state.filters.sortDirection === 'desc' ? 'asc' : 'desc';
    dispatch({ type: 'SET_SORT', payload: { field, direction } });
  };

  const exportCSV = () => {
    const header = 'Date,Description,Category,Type,Amount\n';
    const rows = filteredTransactions.map(t =>
      `${t.date},"${t.description}",${t.category},${t.type},${t.amount}`
    ).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(filteredTransactions, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const SortButton = ({ field, label }: { field: 'date' | 'amount'; label: string }) => {
    const isActive = state.filters.sortField === field;
    return (
      <button
        onClick={() => handleSort(field)}
        className={`flex items-center gap-1 text-xs font-medium transition-colors cursor-pointer ${
          isActive ? 'text-violet-600 dark:text-violet-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
        }`}
      >
        {label}
        {isActive ? (
          state.filters.sortDirection === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />
        ) : (
          <ArrowUpDown className="w-3 h-3 opacity-40" />
        )}
      </button>
    );
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/50 overflow-hidden" id="transactions-section">
      {/* Header */}
      <div className="p-5 lg:p-6 border-b border-slate-100 dark:border-slate-700/50">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">Transactions</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              {filteredTransactions.length} transactions found
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={state.filters.search}
                onChange={e => { dispatch({ type: 'SET_SEARCH', payload: e.target.value }); setPage(0); }}
                className="w-full sm:w-56 pl-9 pr-3 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition-all"
                id="transaction-search"
              />
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                showFilters
                  ? 'bg-violet-50 dark:bg-violet-950/30 border-violet-300 dark:border-violet-700 text-violet-600 dark:text-violet-400'
                  : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-violet-300'
              }`}
              id="filter-toggle"
              aria-label="Toggle filters"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            {/* Export */}
            <div className="relative group">
              <button
                className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-violet-300 transition-all cursor-pointer"
                id="export-button"
                aria-label="Export"
              >
                <Download className="w-4 h-4" />
              </button>
              <div className="absolute right-0 top-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10 overflow-hidden">
                <button onClick={exportCSV} className="block w-full text-left px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer whitespace-nowrap">
                  Export CSV
                </button>
                <button onClick={exportJSON} className="block w-full text-left px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer whitespace-nowrap">
                  Export JSON
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700/50 flex flex-wrap items-center gap-3 animate-slideDown">
            <select
              value={state.filters.category}
              onChange={e => { dispatch({ type: 'SET_CATEGORY_FILTER', payload: e.target.value as Category | 'all' }); setPage(0); }}
              className="text-xs px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-500/20 cursor-pointer"
              id="category-filter"
            >
              <option value="all">All Categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <select
              value={state.filters.type}
              onChange={e => { dispatch({ type: 'SET_TYPE_FILTER', payload: e.target.value as TransactionType | 'all' }); setPage(0); }}
              className="text-xs px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-500/20 cursor-pointer"
              id="type-filter"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <button
              onClick={() => { dispatch({ type: 'RESET_FILTERS' }); setPage(0); }}
              className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
              id="reset-filters"
            >
              <X className="w-3 h-3" /> Reset
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full" id="transactions-table">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-slate-900/30">
              <th className="text-left px-5 lg:px-6 py-3">
                <SortButton field="date" label="Date" />
              </th>
              <th className="text-left px-4 py-3">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Description</span>
              </th>
              <th className="text-left px-4 py-3 hidden sm:table-cell">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Category</span>
              </th>
              <th className="text-left px-4 py-3 hidden md:table-cell">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Type</span>
              </th>
              <th className="text-right px-5 lg:px-6 py-3">
                <SortButton field="amount" label="Amount" />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/30">
            {paged.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-16 text-slate-400 dark:text-slate-500">
                  <div className="flex flex-col items-center gap-2">
                    <Search className="w-8 h-8 opacity-30" />
                    <p className="text-sm">No transactions found</p>
                    <p className="text-xs">Try adjusting your filters</p>
                  </div>
                </td>
              </tr>
            ) : (
              paged.map(t => (
                <tr
                  key={t.id}
                  className="group hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors"
                >
                  <td className="px-5 lg:px-6 py-3.5">
                    <span className="text-sm text-slate-600 dark:text-slate-400 font-mono">
                      {formatDate(t.date)}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="text-base" role="img">
                        {categoryIcons[t.category] || '📦'}
                      </span>
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        {t.description}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden sm:table-cell">
                    <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400">
                      {t.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${
                      t.type === 'income'
                        ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400'
                        : 'bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400'
                    }`}>
                      {t.type === 'income' ? 'Income' : 'Expense'}
                    </span>
                  </td>
                  <td className="px-5 lg:px-6 py-3.5 text-right">
                    <span className={`text-sm font-bold ${
                      t.type === 'income'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-5 lg:px-6 py-4 border-t border-slate-100 dark:border-slate-700/30 flex items-center justify-between">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Page {page + 1} of {totalPages}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              id="prev-page"
            >
              <ChevronLeft className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              let pageNum: number;
              if (totalPages <= 5) {
                pageNum = i;
              } else if (page < 3) {
                pageNum = i;
              } else if (page > totalPages - 4) {
                pageNum = totalPages - 5 + i;
              } else {
                pageNum = page - 2 + i;
              }
              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`w-8 h-8 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    page === pageNum
                      ? 'bg-violet-500 text-white shadow-md shadow-violet-500/25'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                  }`}
                >
                  {pageNum + 1}
                </button>
              );
            })}
            <button
              onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
              disabled={page === totalPages - 1}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              id="next-page"
            >
              <ChevronRight className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
