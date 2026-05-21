'use client';

import { useExpenses } from '@/hooks/useExpenses';
import ExpenseList from '@/components/expenses/ExpenseList';

export default function ExpensesPage() {
  const { expenses, loaded, addExpense, updateExpense, deleteExpense } =
    useExpenses();

  if (!loaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-gray-400">Loading…</div>
      </div>
    );
  }

  return (
    <ExpenseList
      expenses={expenses}
      onAdd={addExpense}
      onUpdate={updateExpense}
      onDelete={deleteExpense}
    />
  );
}
