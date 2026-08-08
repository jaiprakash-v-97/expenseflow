import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useCurrencyFormatter } from '../../hooks/useCurrencyFormatter';
import { useChartTheme } from '../../hooks/useChartTheme';

interface CategoryData {
  name: string;
  value: number;
}

interface CategoryBreakdownChartProps {
  data: CategoryData[];
}

// Aesthetic colors that fit the dark theme
const COLORS = [
  '#3b82f6', // blue-500
  '#10b981', // emerald-500
  '#8b5cf6', // violet-500
  '#f59e0b', // amber-500
  '#ec4899', // pink-500
  '#06b6d4', // cyan-500
  '#f43f5e', // rose-500
  '#84cc16', // lime-500
  '#64748b', // slate-500
];

export const CategoryBreakdownChart: React.FC<CategoryBreakdownChartProps> = ({ data }) => {
  const chartTheme = useChartTheme();
  const formatCurrency = useCurrencyFormatter();

  if (data.length === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center text-slate-500 dark:text-[#8B949E]">
        No report data available
      </div>
    );
  }

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((_entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: unknown) => [`${formatCurrency(Number(value))}`, 'Amount']}
            contentStyle={{ 
              backgroundColor: chartTheme.tooltipBg, 
              border: `1px solid ${chartTheme.gridColor}`,
              borderRadius: '0.5rem',
              color: chartTheme.tooltipColor
            }}
            itemStyle={{ color: chartTheme.tooltipColor }}
          />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            iconType="circle"
            wrapperStyle={{ fontSize: '12px', color: chartTheme.textColor }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
