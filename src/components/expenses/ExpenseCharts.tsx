import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { useExpenses } from '../../hooks/useExpenses';
import { useCurrencyFormatter } from '../../hooks/useCurrencyFormatter';
import { ExpenseCategory } from '../../types';
import { useChartTheme } from '../../hooks/useChartTheme';

export const ExpenseCharts: React.FC = () => {
  const { expenses, categoryBreakdown } = useExpenses();
  const chartTheme = useChartTheme();
  const formatCurrency = useCurrencyFormatter();

  // Process data for Monthly Trend (last 6 months)
  const monthlyTrendData = React.useMemo(() => {
    const today = new Date();
    const result = [];
    
    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const monthLabel = d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
      
      const total = expenses
        .filter(e => {
          const eDate = new Date(e.date);
          return eDate.getMonth() === d.getMonth() && eDate.getFullYear() === d.getFullYear();
        })
        .reduce((sum, e) => sum + e.amount, 0);
        
      result.push({ name: monthLabel, amount: total });
    }
    return result;
  }, [expenses]);

  const COLORS: Record<string, string> = {
    [ExpenseCategory.FOOD]: '#f97316', // orange-500
    [ExpenseCategory.TRANSPORT]: '#3b82f6', // blue-500
    [ExpenseCategory.SHOPPING]: '#ec4899', // pink-500
    [ExpenseCategory.BILLS]: '#ef4444', // red-500
    [ExpenseCategory.ENTERTAINMENT]: '#a855f7', // purple-500
    [ExpenseCategory.HEALTHCARE]: '#14b8a6', // teal-500
    [ExpenseCategory.EDUCATION]: '#6366f1', // indigo-500
    [ExpenseCategory.TRAVEL]: '#06b6d4', // cyan-500
    [ExpenseCategory.OTHER]: '#64748b', // slate-500
  };

  const pieData = categoryBreakdown.map(item => ({
    name: item.category,
    value: item.value,
    color: COLORS[item.category] || COLORS[ExpenseCategory.OTHER],
  }));



  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Monthly Trend Chart */}
      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-[#334155] p-6 shadow-card dark:shadow-dark-card transition-all">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-[#F8FAFC] mb-6">Monthly Trend</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyTrendData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartTheme.gridColor} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: chartTheme.textColor, fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: chartTheme.textColor, fontSize: 12 }} tickFormatter={(value) => formatCurrency(value)} />
              <RechartsTooltip 
                cursor={{ fill: chartTheme.tooltipCursor }}
                contentStyle={{ borderRadius: '12px', border: `1px solid ${chartTheme.gridColor}`, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)', backgroundColor: chartTheme.tooltipBg, color: chartTheme.tooltipColor }}
                formatter={(value: unknown) => [formatCurrency(Number(value)), 'Amount']}
              />
              <Bar dataKey="amount" fill="#4F46E5" radius={[6, 6, 0, 0]} maxBarSize={50} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Breakdown Pie Chart */}
      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-[#334155] p-6 shadow-card dark:shadow-dark-card transition-all">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-[#F8FAFC] mb-6">Category Breakdown</h3>
        <div className="h-[300px] w-full flex items-center justify-center">
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '8px', border: `1px solid ${chartTheme.gridColor}`, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: chartTheme.tooltipBg, color: chartTheme.tooltipColor }}
                  formatter={(value: unknown) => [formatCurrency(Number(value)), 'Amount']}
                />
                <Legend 
                  layout="vertical" 
                  verticalAlign="middle" 
                  align="right"
                  iconType="circle"
                  wrapperStyle={{ fontSize: '12px', color: chartTheme.textColor }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-slate-400 text-sm">No data available for selected filters.</div>
          )}
        </div>
      </div>
    </div>
  );
};
