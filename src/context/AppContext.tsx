import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { Transaction, FilterState, Category, SortField, SortDirection, TransactionType } from '../types';
import { generateMockTransactions } from '../data/mockData';

interface AppState {
  transactions: Transaction[];
  role: 'user';
  filters: FilterState;
  darkMode: boolean;
}

type Action =
  | { type: 'SET_TRANSACTIONS'; payload: Transaction[] }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: string }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_CATEGORY_FILTER'; payload: Category | 'all' }
  | { type: 'SET_TYPE_FILTER'; payload: TransactionType | 'all' }
  | { type: 'SET_SORT'; payload: { field: SortField; direction: SortDirection } }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'RESET_FILTERS' };

const initialFilters: FilterState = {
  search: '',
  category: 'all',
  type: 'all',
  sortField: 'date',
  sortDirection: 'desc',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return fallback;
}

function getInitialState(): AppState {
  const savedTransactions = loadFromStorage<Transaction[] | null>('fintrack_transactions', null);
  const savedDarkMode = loadFromStorage<boolean>('fintrack_darkMode', false);

  return {
    transactions: savedTransactions || generateMockTransactions(60),
    role: 'user' as const,
    filters: initialFilters,
    darkMode: savedDarkMode,
  };
}

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'DELETE_TRANSACTION':
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) };

    case 'SET_SEARCH':
      return { ...state, filters: { ...state.filters, search: action.payload } };
    case 'SET_CATEGORY_FILTER':
      return { ...state, filters: { ...state.filters, category: action.payload } };
    case 'SET_TYPE_FILTER':
      return { ...state, filters: { ...state.filters, type: action.payload } };
    case 'SET_SORT':
      return {
        ...state,
        filters: {
          ...state.filters,
          sortField: action.payload.field,
          sortDirection: action.payload.direction,
        },
      };
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    case 'RESET_FILTERS':
      return { ...state, filters: initialFilters };
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  filteredTransactions: Transaction[];
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, undefined, getInitialState);

  // Persist transactions
  useEffect(() => {
    localStorage.setItem('fintrack_transactions', JSON.stringify(state.transactions));
  }, [state.transactions]);

  // Persist dark mode
  useEffect(() => {
    localStorage.setItem('fintrack_darkMode', JSON.stringify(state.darkMode));
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  // Compute filtered transactions
  const filteredTransactions = state.transactions
    .filter(t => {
      const { search, category, type } = state.filters;
      const matchSearch = !search ||
        t.description.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'all' || t.category === category;
      const matchType = type === 'all' || t.type === type;
      return matchSearch && matchCategory && matchType;
    })
    .sort((a, b) => {
      const { sortField, sortDirection } = state.filters;
      let cmp = 0;
      if (sortField === 'date') {
        cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else {
        cmp = a.amount - b.amount;
      }
      return sortDirection === 'asc' ? cmp : -cmp;
    });

  const totalIncome = state.transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = state.transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalBalance = totalIncome - totalExpenses;

  return (
    <AppContext.Provider value={{ state, dispatch, filteredTransactions, totalBalance, totalIncome, totalExpenses }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
