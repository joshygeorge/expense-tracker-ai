import { formatCurrency } from '@/utils/formatting';
import { Category, CATEGORY_COLORS } from '@/types/expense';

interface Props {
  totalSpend: number;
  monthlySpend: number;
  spendByCategory: Record<string, number>;
  expenseCount: number;
}

export default function SummaryCards({
  totalSpend,
  monthlySpend,
  spendByCategory,
  expenseCount,
}: Props) {
  const topCategory = Object.entries(spendByCategory).sort(
    ([, a], [, b]) => b - a
  )[0];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card
        label="Total Spend"
        value={formatCurrency(totalSpend)}
        sub={`${expenseCount} expenses`}
        color="indigo"
        icon="💳"
      />
      <Card
        label="This Month"
        value={formatCurrency(monthlySpend)}
        sub={new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}
        color="emerald"
        icon="📅"
      />
      <Card
        label="Top Category"
        value={topCategory ? topCategory[0] : '—'}
        sub={topCategory ? formatCurrency(topCategory[1]) : 'No data'}
        color="amber"
        icon="📊"
        dot={topCategory ? CATEGORY_COLORS[topCategory[0] as Category] : undefined}
      />
      <Card
        label="Avg per Expense"
        value={expenseCount ? formatCurrency(totalSpend / expenseCount) : '—'}
        sub="all time"
        color="purple"
        icon="📈"
      />
    </div>
  );
}

const colorMap = {
  indigo: 'bg-indigo-50 text-indigo-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  amber: 'bg-amber-50 text-amber-600',
  purple: 'bg-purple-50 text-purple-600',
};

function Card({
  label,
  value,
  sub,
  color,
  icon,
  dot,
}: {
  label: string;
  value: string;
  sub: string;
  color: keyof typeof colorMap;
  icon: string;
  dot?: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-gray-500">{label}</span>
        <span className={`text-lg rounded-lg w-9 h-9 flex items-center justify-center ${colorMap[color]}`}>
          {icon}
        </span>
      </div>
      <div className="flex items-center gap-2">
        {dot && (
          <span
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: dot }}
          />
        )}
        <p className="text-2xl font-bold text-gray-900 truncate">{value}</p>
      </div>
      <p className="text-xs text-gray-500 mt-1">{sub}</p>
    </div>
  );
}
