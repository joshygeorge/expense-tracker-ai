'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { formatCurrency } from '@/utils/formatting';
import { format, parseISO } from 'date-fns';

interface Props {
  monthlyTrend: { month: string; amount: number }[];
}

export default function MonthlyChart({ monthlyTrend }: Props) {
  const data = monthlyTrend.map((item) => ({
    ...item,
    label: format(parseISO(`${item.month}-01`), 'MMM'),
  }));

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-semibold text-gray-900 mb-4">Monthly Spending</h3>
        <div className="h-48 flex items-center justify-center text-gray-400 text-sm">
          No data yet
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="font-semibold text-gray-900 mb-4">Monthly Spending</h3>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${v}`}
            />
            <Tooltip
              formatter={(value) => [formatCurrency(Number(value)), 'Spent']}
              contentStyle={{ fontSize: 12, borderRadius: 8 }}
              cursor={{ fill: '#f5f3ff' }}
            />
            <Bar dataKey="amount" fill="#6366f1" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
