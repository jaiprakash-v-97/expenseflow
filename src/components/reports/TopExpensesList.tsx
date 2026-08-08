import React from 'react';
import { Expense } from '../../types';
import { useCurrencyFormatter } from '../../hooks/useCurrencyFormatter';

interface TopExpensesListProps {
  expenses: Expense[];
}

export const TopExpensesList: React.FC<TopExpensesListProps> = ({ expenses }) => {
  const formatCurrency = useCurrencyFormatter();
  if (expenses.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-slate-500 dark:text-slate-400">
        No report data available
      </div>
    );
  }

  // Get top 10 highest expenses
  const topExpenses = [...expenses]
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 10);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 dark:border-[#334155]">
            <th className="py-3 px-4 text-sm font-medium text-slate-500 dark:text-[#94A3B8]">Date</th>
            <th className="py-3 px-4 text-sm font-medium text-slate-500 dark:text-[#94A3B8]">Expense Title</th>
            <th className="py-3 px-4 text-sm font-medium text-slate-500 dark:text-[#94A3B8]">Category</th>
            <th className="py-3 px-4 text-sm font-medium text-slate-500 dark:text-[#94A3B8] text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-[#334155]">
          {topExpenses.map((expense) => {
            const date = new Date(expense.date).toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            });

            return (
              <tr 
                key={expense.id}
                className="hover:bg-slate-50/70 dark:hover:bg-[#374151]/50 transition-colors"
              >
                <td className="py-3 px-4 text-sm text-slate-600 dark:text-[#94A3B8]">
                  {date}
                </td>
                <td className="py-3 px-4 text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
                  {expense.title}
                </td>
                <td className="py-3 px-4 text-sm">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-primary/10 text-primary">
                    {expense.category}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm font-semibold text-right text-slate-900 dark:text-[#F8FAFC]">
                  {formatCurrency(expense.amount)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
