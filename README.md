# FinTrack — Finance Dashboard

A clean, modern, and fully responsive finance dashboard built with React, TypeScript, Tailwind CSS v4, and Recharts. Track your income, expenses, and gain actionable financial insights — all in one beautiful interface.

![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite)

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js ≥18
- npm

### Install & Run
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production
```bash
npm run build
npm run preview
```

---

## ✨ Features Implemented

### 📊 Dashboard Overview
- **Summary Cards** — Total Balance, Total Income, Total Expenses with trend indicators
- **Balance Trend Chart** — Area chart showing income vs expenses over time (Recharts)
- **Spending by Category** — Interactive donut chart with category breakdown and progress bars

### 💳 Transactions Section
- Full transaction table with **Date**, **Description**, **Category**, **Type**, and **Amount**
- **Search** — Filter transactions by description or category
- **Category Filter** — Dropdown to filter by specific spending categories
- **Type Filter** — Filter by Income or Expense
- **Sorting** — Sort by date or amount (ascending/descending)
- **Pagination** — 10 items per page with smart page navigation
- **Empty State** — Graceful handling when no transactions match

### 👁 Role-Based UI
- Toggle between **Viewer** and **Admin** roles via header dropdown
- UI dynamically updates based on selected role
- Viewer mode is the default (user-focused, read-only view)

### 🔍 Insights Section
- **Top Spending Category** — Identifies where most money goes with percentage
- **Monthly Comparison** — Shows spending increase/decrease vs previous month
- **Savings Rate** — Calculates and evaluates your savings percentage
- **Average Expense** — Shows average transaction size and largest expense
- **Personalized Tips** — Context-aware financial advice based on your data

### 🌙 Dark Mode
- Full dark mode support with smooth transitions
- Persisted in localStorage across sessions

### 📥 Data Export
- **Export to CSV** — Download filtered transactions as CSV
- **Export to JSON** — Download filtered transactions as JSON

### 💾 State Management
- React Context API with `useReducer` for centralized state
- `localStorage` persistence for transactions and dark mode preference
- Computed values (totals, filtered results) derived in context

### 🎨 UI/UX Polish
- **Modern Design** — Glassmorphism header, gradient accents, card layouts
- **Responsive** — Mobile-first design, works on all screen sizes
- **Animations** — Fade-in on load, hover effects, smooth transitions
- **Custom Scrollbar** — Styled scrollbar for category list
- **Lucide Icons** — Consistent, beautiful icon set
- **Inter Font** — Premium typography from Google Fonts

---

## 🏗 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI framework |
| **TypeScript** | Type safety |
| **Vite 8** | Build tool & dev server |
| **Tailwind CSS v4** | Utility-first styling |
| **Recharts** | Data visualization (charts) |
| **Lucide React** | Icon library |
| **Context API + useReducer** | State management |
| **localStorage** | Data persistence |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.tsx          # App header with logo, role toggle, dark mode
│   ├── SummaryCards.tsx     # Balance, income, expense cards
│   ├── BalanceChart.tsx     # Income vs expense area chart
│   ├── SpendingChart.tsx    # Category donut chart
│   ├── TransactionTable.tsx # Searchable, filterable, sortable table
│   └── InsightsPanel.tsx    # Financial insights and tips
├── context/
│   └── AppContext.tsx       # Central state management
├── data/
│   └── mockData.ts         # Mock transaction generator
├── types/
│   └── index.ts            # TypeScript type definitions
├── App.tsx                  # Main app layout
├── main.tsx                 # Entry point
└── index.css               # Global styles & Tailwind config
```

---

## 💡 Design Decisions

1. **Tailwind CSS v4** — Uses the new `@import "tailwindcss"` syntax and `@custom-variant` for dark mode, eliminating the need for a separate config file.

2. **useReducer over useState** — Centralized state management with clear action types makes the app predictable and easy to extend.

3. **Mock Data Generator** — Realistic transaction data with proper categories and descriptions, rather than hardcoded arrays, making the demo feel authentic.

4. **Viewer-First Design** — Per requirements, the default experience is a clean, read-only dashboard optimized for data consumption.

5. **Component Isolation** — Each component is self-contained with its own data fetching from context, making them reusable and testable.

6. **Performance** — `useMemo` for expensive computations (chart data, insights), pagination to limit DOM nodes.

---

## 📄 License

MIT
