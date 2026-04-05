export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Salary'
  | 'Freelance'
  | 'Investments'
  | 'Food & Dining'
  | 'Shopping'
  | 'Transportation'
  | 'Entertainment'
  | 'Healthcare'
  | 'Utilities'
  | 'Rent'
  | 'Education'
  | 'Travel'
  | 'Gifts'
  | 'Other';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: Category;
  type: TransactionType;
}

export type UserRole = 'user';

export type SortField = 'date' | 'amount';
export type SortDirection = 'asc' | 'desc';

export interface FilterState {
  search: string;
  category: Category | 'all';
  type: TransactionType | 'all';
  sortField: SortField;
  sortDirection: SortDirection;
}

export interface Insight {
  title: string;
  value: string;
  description: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: string;
}
