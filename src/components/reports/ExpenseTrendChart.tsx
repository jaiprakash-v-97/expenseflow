import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useChartTheme } from '../../hooks/useChartTheme';
import { getDynamicExpenseTrend } from '../../utils/chart';
import { Expense } from '../../types';
import { useCurrencyFormatter } from '../../hooks/useCurrencyFormatter';

interface ExpenseTrendChartProps {
  expenses: Expense[];
}


export const ExpenseTrendChart: React.FC<ExpenseTrendChartProps> = ({ expenses }) => {
  const chartTheme = useChartTheme();
  const formatCurrency = useCurrencyFormatter();

  const data = useMemo(() => getDynamicExpenseTrend(expenses), [expenses]);

  if (expenses.length === 0) {
    return (
      <div className="flex items-center justify-center h-[350px] text-slate-500 dark:text-slate-400 mt-4">
        No report data available
      </div>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-[#161B22] p-4 rounded-xl border border-slate-200 dark:border-[#30363D] shadow-lg">
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{label}</p>
          <p className="text-slate-900 dark:text-white font-bold text-lg">
            Total Expenses: {formatCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full flex flex-col">
      <div className="h-[350px] w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: 20,
              bottom: 0,
            }}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke={chartTheme.gridColor} 
              vertical={false} 
              opacity={0.4}
            />
            <XAxis
              dataKey="name"
              stroke={chartTheme.textColor}
              fontSize={12}
              tickLine={false}
              axisLine={false}
              dy={10}
              tickFormatter={(value) => value.substring(0, 3)}
            />
            <YAxis
              stroke={chartTheme.textColor}
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => formatCurrency(value)}
              dx={-10}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#3b82f6', strokeWidth: 1, strokeDasharray: '4 4' }} />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#3b82f6"
              strokeWidth={3}
              animationDuration={1500}
              animationEasing="ease-in-out"
              activeDot={{ r: 6, fill: '#3b82f6', stroke: '#ffffff', strokeWidth: 2 }}
              dot={{ r: 4, fill: '#ffffff', stroke: '#3b82f6', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
