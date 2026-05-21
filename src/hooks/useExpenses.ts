'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Expense, FilterState } from '@/types/expense';
import { loadExpenses, saveExpenses, generateId } from '@/utils/storage';

export type ExpenseInput = Omit<Expense, 'id' | 'createdAt'>;

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setExpenses(loadExpenses());
    setLoaded(true);
  }, []);

  const persist = useCallback((updated: Expense[]) => {
    setExpenses(updated);
    saveExpenses(updated);
  }, []);

  const addExpense = useCallback(
    (input: ExpenseInput) => {
      const expense: Expense = {
        ...input,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      persist([expense, ...expenses]);
      return expense;
    },
    [expenses, persist]
  );

  const updateExpense = useCallback(
    (id: string, input: ExpenseInput) => {
      persist(expenses.map((e) => (e.id === id ? { ...e, ...input } : e)));
    },
    [expenses, persist]
  );

  const deleteExpense = useCallback(
    (id: string) => {
      persist(expenses.filter((e) => e.id !== id));
    },
    [expenses, persist]
  );

  const totalSpend = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  );

  const monthlySpend = useMemo(() => {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();
    return expenses
      .filter((e) => {
        const d = new Date(e.date);
        return d.getMonth() === month && d.getFullYear() === year;
      })
      .reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const spendByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    expenses.forEach((e) => {
      map[e.category] = (map[e.category] || 0) + e.amount;
    });
    return map;
  }, [expenses]);

  const monthlyTrend = useMemo(() => {
    const map: Record<string, number> = {};
    expenses.forEach((e) => {
      const key = e.date.slice(0, 7);
      map[key] = (map[key] || 0) + e.amount;
    });
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([month, amount]) => ({ month, amount }));
  }, [expenses]);

  return {
    expenses,
    loaded,
    addExpense,
    updateExpense,
    deleteExpense,
    totalSpend,
    monthlySpend,
    spendByCategory,
    monthlyTrend,
  };
}

export function useFilteredExpenses(
  expenses: Expense[],
  filters: FilterState
) {
  return useMemo(() => {
    return expenses.filter((e) => {
      if (filters.category !== 'All' && e.category !== filters.category)
        return false;
      if (filters.dateFrom && e.date < filters.dateFrom) return false;
      if (filters.dateTo && e.date > filters.dateTo) return false;
      if (
        filters.searchQuery &&
        !e.description
          .toLowerCase()
          .includes(filters.searchQuery.toLowerCase())
      )
        return false;
      return true;
    });
  }, [expenses, filters]);
}

export function defaultFilters(): FilterState {
  return {
    dateFrom: '',
    dateTo: '',
    category: 'All',
    searchQuery: '',
  };
}
