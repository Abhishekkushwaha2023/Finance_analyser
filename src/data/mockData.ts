import type { Transaction, Category } from '../types';

const categories: Category[] = [
  'Salary', 'Freelance', 'Investments', 'Food & Dining', 'Shopping',
  'Transportation', 'Entertainment', 'Healthcare', 'Utilities', 'Rent',
  'Education', 'Travel', 'Gifts', 'Other'
];

const incomeCategories: Category[] = ['Salary', 'Freelance', 'Investments', 'Gifts'];
const expenseCategories: Category[] = [
  'Food & Dining', 'Shopping', 'Transportation', 'Entertainment',
  'Healthcare', 'Utilities', 'Rent', 'Education', 'Travel', 'Other'
];

const incomeDescriptions: Record<string, string[]> = {
  'Salary': ['Monthly Salary', 'Bonus Payment', 'Overtime Pay'],
  'Freelance': ['Web Design Project', 'Consulting Fee', 'Content Writing', 'App Development'],
  'Investments': ['Stock Dividends', 'Interest Income', 'Crypto Gains', 'Mutual Fund Returns'],
  'Gifts': ['Birthday Gift', 'Holiday Bonus', 'Cash Gift'],
};

const expenseDescriptions: Record<string, string[]> = {
  'Food & Dining': ['Grocery Store', 'Restaurant Dinner', 'Coffee Shop', 'Food Delivery', 'Lunch'],
  'Shopping': ['Amazon Purchase', 'Clothing Store', 'Electronics', 'Home Decor'],
  'Transportation': ['Gas Station', 'Uber Ride', 'Metro Pass', 'Car Maintenance', 'Parking'],
  'Entertainment': ['Netflix Subscription', 'Movie Tickets', 'Concert', 'Gaming', 'Spotify'],
  'Healthcare': ['Pharmacy', 'Doctor Visit', 'Gym Membership', 'Dental Checkup'],
  'Utilities': ['Electric Bill', 'Water Bill', 'Internet Bill', 'Phone Bill'],
  'Rent': ['Monthly Rent', 'Apartment Rent'],
  'Education': ['Online Course', 'Book Purchase', 'Workshop Fee', 'Certification'],
  'Travel': ['Flight Ticket', 'Hotel Stay', 'Airbnb', 'Travel Insurance'],
  'Other': ['Miscellaneous', 'ATM Withdrawal', 'Bank Fee', 'Donation'],
};

function randomBetween(min: number, max: number): number {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function generateMockTransactions(count: number = 60): Transaction[] {
  const transactions: Transaction[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const isIncome = Math.random() < 0.35;
    const type = isIncome ? 'income' : 'expense';
    const category = isIncome ? randomItem(incomeCategories) : randomItem(expenseCategories);
    const descriptions = isIncome ? incomeDescriptions[category] : expenseDescriptions[category];
    const description = randomItem(descriptions || ['Transaction']);

    const daysAgo = Math.floor(Math.random() * 180);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);

    const amount = isIncome
      ? randomBetween(500, 8000)
      : randomBetween(10, 2000);

    transactions.push({
      id: generateId(),
      date: date.toISOString().split('T')[0],
      description,
      amount,
      category,
      type,
    });
  }

  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export { categories, incomeCategories, expenseCategories };
