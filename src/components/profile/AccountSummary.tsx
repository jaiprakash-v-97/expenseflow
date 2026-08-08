import React, { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { User } from '../../types';
import { useExpenses } from '../../hooks/useExpenses';
import { ShieldCheck, Calendar, Wallet, ReceiptText, PieChart } from 'lucide-react';
import { useCurrencyFormatter } from '../../hooks/useCurrencyFormatter';

interface AccountSummaryProps {
  user: User;
}

export const AccountSummary: React.FC<AccountSummaryProps> = ({ user }) => {
  const { totalExpenses, transactionCount, expenses } = useExpenses();
  const formatCurrency = useCurrencyFormatter();

  const registrationDate = user.createdAt 
    ? new Date(user.createdAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }) 
    : 'Unknown';

  const mostUsedCategory = useMemo(() => {
    if (!expenses.length) return 'None';
    
    const counts = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    let maxCategory = '';
    let maxCount = -1;

    for (const [category, count] of Object.entries(counts)) {
      if (count > maxCount) {
        maxCount = count;
        maxCategory = category;
      }
    }

    return maxCategory;
  }, [expenses]);

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-500" />
          <CardTitle>Account Summary</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#334155] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 dark:bg-[#1F2937] rounded-xl">
                <Wallet className="w-4 h-4 text-emerald-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">Total Expenses</p>
                <p className="text-xs text-slate-500 dark:text-[#94A3B8]">All time spending</p>
              </div>
            </div>
            <span className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
              {formatCurrency(totalExpenses)}
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#334155] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 dark:bg-[#1F2937] rounded-xl">
                <ReceiptText className="w-4 h-4 text-blue-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">Total Transactions</p>
                <p className="text-xs text-slate-500 dark:text-[#94A3B8]">All time records</p>
              </div>
            </div>
            <span className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
              {transactionCount}
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#334155] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 dark:bg-[#1F2937] rounded-xl">
                <PieChart className="w-4 h-4 text-purple-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">Most Used Category</p>
                <p className="text-xs text-slate-500 dark:text-[#94A3B8]">By transaction count</p>
              </div>
            </div>
            <span className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC] capitalize">
              {mostUsedCategory}
            </span>
          </div>

          <div className="flex items-center justify-between pb-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 dark:bg-[#1F2937] rounded-xl">
                <Calendar className="w-4 h-4 text-amber-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">Member Since</p>
                <p className="text-xs text-slate-500 dark:text-[#94A3B8]">Registration date</p>
              </div>
            </div>
            <span className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
              {registrationDate}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
