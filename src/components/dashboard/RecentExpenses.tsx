import Link from 'next/link';
import { Expense } from '@/types/expense';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '@/types/expense';
import { formatCurrency, formatDate } from '@/utils/formatting';

interface Props {
  expenses: Expense[];
}

export default function RecentExpenses({ expenses }: Props) {
  const recent = expenses.slice(0, 5);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Recent Expenses</h3>
        <Link
          href="/expenses"
          className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
        >
          View all →
        </Link>
      </div>
      {recent.length === 0 ? (
        <div className="py-8 text-center text-gray-400 text-sm">
          No expenses yet.{' '}
          <Link href="/expenses" className="text-indigo-600 hover:underline">
            Add your first one
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-gray-100">
          {recent.map((expense) => (
            <li key={expense.id} className="py-3 flex items-center gap-3">
              <span
                className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                style={{
                  backgroundColor: `${CATEGORY_COLORS[expense.category]}20`,
                }}
              >
                {CATEGORY_ICONS[expense.category]}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {expense.description}
                </p>
                <p className="text-xs text-gray-500">
                  {expense.category} · {formatDate(expense.date)}
                </p>
              </div>
              <span className="text-sm font-semibold text-gray-900 flex-shrink-0">
                {formatCurrency(expense.amount)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
