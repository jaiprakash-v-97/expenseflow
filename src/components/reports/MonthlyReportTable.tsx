import React, { useState } from 'react';
import { useCurrencyFormatter } from '../../hooks/useCurrencyFormatter';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

export interface MonthlyReportData {
  month: string;
  transactions: number;
  totalExpenses: number;
  averageExpense: number;
  // For precise sorting
  timestamp: number; 
}

interface MonthlyReportTableProps {
  data: MonthlyReportData[];
}

type SortField = 'month' | 'transactions' | 'totalExpenses' | 'averageExpense';
type SortDirection = 'asc' | 'desc';

export const MonthlyReportTable: React.FC<MonthlyReportTableProps> = ({ data }) => {
  const [sortField, setSortField] = useState<SortField>('month');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const formatCurrency = useCurrencyFormatter();

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc'); // Default to descending when switching fields
    }
  };

  const sortedData = [...data].sort((a, b) => {
    const modifier = sortDirection === 'asc' ? 1 : -1;
    
    switch (sortField) {
      case 'month':
        return (a.timestamp - b.timestamp) * modifier;
      case 'transactions':
        return (a.transactions - b.transactions) * modifier;
      case 'totalExpenses':
        return (a.totalExpenses - b.totalExpenses) * modifier;
      case 'averageExpense':
        return (a.averageExpense - b.averageExpense) * modifier;
      default:
        return 0;
    }
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="w-4 h-4 text-slate-500" />;
    return sortDirection === 'asc' ? (
      <ArrowUp className="w-4 h-4 text-accent" />
    ) : (
      <ArrowDown className="w-4 h-4 text-accent" />
    );
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left text-slate-600 dark:text-[#94A3B8]">
        <thead className="text-xs uppercase bg-slate-50 dark:bg-[#1F2937] text-slate-500 dark:text-[#94A3B8] border-b border-slate-200 dark:border-[#334155]">
          <tr>
            <th 
              scope="col" 
              className="px-6 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-[#374151]/50 transition-colors"
              onClick={() => handleSort('month')}
            >
              <div className="flex items-center gap-2">
                Month <SortIcon field="month" />
              </div>
            </th>
            <th 
              scope="col" 
              className="px-6 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-[#374151]/50 transition-colors"
              onClick={() => handleSort('transactions')}
            >
              <div className="flex items-center justify-end gap-2">
                Transactions <SortIcon field="transactions" />
              </div>
            </th>
            <th 
              scope="col" 
              className="px-6 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-[#374151]/50 transition-colors"
              onClick={() => handleSort('totalExpenses')}
            >
              <div className="flex items-center justify-end gap-2">
                Total Expenses <SortIcon field="totalExpenses" />
              </div>
            </th>
            <th 
              scope="col" 
              className="px-6 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-[#374151]/50 transition-colors"
              onClick={() => handleSort('averageExpense')}
            >
              <div className="flex items-center justify-end gap-2">
                Average Expense <SortIcon field="averageExpense" />
              </div>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-[#334155]">
          {sortedData.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-6 py-8 text-center text-slate-500 dark:text-[#94A3B8]">
                No monthly data available for the selected period.
              </td>
            </tr>
          ) : (
            sortedData.map((row) => (
              <tr 
                key={row.month} 
                className="hover:bg-slate-50/70 dark:hover:bg-[#374151]/50 transition-colors"
              >
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-[#F8FAFC]">
                  {row.month}
                </td>
                <td className="px-6 py-4 text-right">
                  {row.transactions}
                </td>
                <td className="px-6 py-4 text-right font-medium text-slate-900 dark:text-[#F8FAFC]">
                  {formatCurrency(row.totalExpenses)}
                </td>
                <td className="px-6 py-4 text-right text-slate-500 dark:text-[#94A3B8]">
                  {formatCurrency(row.averageExpense)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
