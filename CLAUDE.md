# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # dev server at http://localhost:3000
npm run build    # production build (also runs ESLint + tsc)
npm run lint     # ESLint only
npx tsc --noEmit # type-check only (faster than build)
```

## Architecture

**Next.js 14 App Router** single-user expense tracker. Data persists in `localStorage` — there is no backend or database.

### Key data flow

1. `src/types/expense.ts` — single source of truth for `Expense`, `Category`, `CATEGORY_COLORS`, `CATEGORY_ICONS`
2. `src/utils/storage.ts` — thin wrapper around `localStorage` (`loadExpenses` / `saveExpenses`)
3. `src/hooks/useExpenses.ts` — all state lives here. `useExpenses()` bootstraps from localStorage on mount; `addExpense` / `updateExpense` / `deleteExpense` update both React state and localStorage atomically. `useFilteredExpenses()` is a pure memoized filter — it does **not** own state.
4. Pages (`src/app/page.tsx`, `src/app/expenses/page.tsx`) call `useExpenses()` at the top level, then pass data down as props. Both pages are `'use client'` because they read from localStorage.

### Directory map

```
src/
  app/              Next.js App Router pages + layout
  components/
    dashboard/      SummaryCards, CategoryChart (recharts PieChart), MonthlyChart (recharts BarChart), RecentExpenses
    expenses/       ExpenseForm (add/edit with validation), ExpenseList (search + filter shell), ExpenseItem (row with inline delete confirm)
    ui/             Modal (Escape key + backdrop click to close)
  hooks/            useExpenses, useFilteredExpenses, defaultFilters
  types/            expense.ts — all domain types
  utils/            storage.ts, formatting.ts, export.ts (CSV download)
```

### Design conventions

- Tailwind only — no CSS modules or styled-components
- Category colors come from `CATEGORY_COLORS` in `types/expense.ts`; never hardcode them elsewhere
- All currency formatting goes through `formatCurrency()` in `utils/formatting.ts`
- Delete has an inline two-step confirm (no modal) — see `ExpenseItem.tsx`
- Charts use recharts; both chart components handle the empty-data state themselves (no data = placeholder message)

## Dependencies

- `recharts` — charts (PieChart, BarChart)
- `date-fns` — date formatting only; `parseISO` + `format` from this package
- `next.config.mjs` sets `transpilePackages: ['recharts']` — required for SSR compatibility
