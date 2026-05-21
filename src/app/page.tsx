'use client';

import { useExpenses } from '@/hooks/useExpenses';
import SummaryCards from '@/components/dashboard/SummaryCards';
import CategoryChart from '@/components/dashboard/CategoryChart';
import MonthlyChart from '@/components/dashboard/MonthlyChart';
import RecentExpenses from '@/components/dashboard/RecentExpenses';

export default function DashboardPage() {
  const {
    expenses,
    loaded,
    totalSpend,
    monthlySpend,
    spendByCategory,
    monthlyTrend,
  } = useExpenses();

  if (!loaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-gray-400">Loading…</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">Your spending at a glance</p>
      </div>

      <SummaryCards
        totalSpend={totalSpend}
        monthlySpend={monthlySpend}
        spendByCategory={spendByCategory}
        expenseCount={expenses.length}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CategoryChart spendByCategory={spendByCategory} />
        <MonthlyChart monthlyTrend={monthlyTrend} />
      </div>

      <RecentExpenses expenses={expenses} />
    </div>
  );
}
