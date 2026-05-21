'use client';

import { useState } from 'react';
import { Expense } from '@/types/expense';
import { FilterState } from '@/types/expense';
import { useFilteredExpenses, defaultFilters, ExpenseInput } from '@/hooks/useExpenses';
import { formatCurrency } from '@/utils/formatting';
import { exportToCSV } from '@/utils/export';
import FilterBar from './FilterBar';
import ExpenseItem from './ExpenseItem';
import ExpenseForm from './ExpenseForm';
import Modal from '@/components/ui/Modal';

interface Props {
  expenses: Expense[];
  onAdd: (data: ExpenseInput) => void;
  onUpdate: (id: string, data: ExpenseInput) => void;
  onDelete: (id: string) => void;
}

export default function ExpenseList({ expenses, onAdd, onUpdate, onDelete }: Props) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters());
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const filtered = useFilteredExpenses(expenses, filters);

  const handleAdd = (data: ExpenseInput) => {
    onAdd(data);
    setShowAddModal(false);
  };

  const handleUpdate = (data: ExpenseInput) => {
    if (editingExpense) {
      onUpdate(editingExpense.id, data);
      setEditingExpense(null);
    }
  };

  const total = filtered.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {filtered.length} expense{filtered.length !== 1 ? 's' : ''} ·{' '}
            {formatCurrency(total)}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => exportToCSV(filtered)}
            disabled={filtered.length === 0}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-40 transition-colors"
          >
            Export CSV
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            + Add Expense
          </button>
        </div>
      </div>

      <FilterBar
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(defaultFilters())}
      />

      <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-gray-400 text-sm">
              {expenses.length === 0
                ? 'No expenses yet. Add your first one!'
                : 'No expenses match your filters.'}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100 px-4">
            {filtered.map((expense) => (
              <ExpenseItem
                key={expense.id}
                expense={expense}
                onEdit={setEditingExpense}
                onDelete={onDelete}
              />
            ))}
          </ul>
        )}
      </div>

      {showAddModal && (
        <Modal title="Add Expense" onClose={() => setShowAddModal(false)}>
          <ExpenseForm onSubmit={handleAdd} onCancel={() => setShowAddModal(false)} />
        </Modal>
      )}

      {editingExpense && (
        <Modal title="Edit Expense" onClose={() => setEditingExpense(null)}>
          <ExpenseForm
            initial={editingExpense}
            onSubmit={handleUpdate}
            onCancel={() => setEditingExpense(null)}
          />
        </Modal>
      )}
    </div>
  );
}
