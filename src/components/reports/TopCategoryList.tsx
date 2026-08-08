import React from 'react';
import { useCurrencyFormatter } from '../../hooks/useCurrencyFormatter';

interface CategoryRank {
  name: string;
  amount: number;
  percentage: number;
}

interface TopCategoryListProps {
  categories: CategoryRank[];
}

export const TopCategoryList: React.FC<TopCategoryListProps> = ({ categories }) => {
  const formatCurrency = useCurrencyFormatter();
  if (categories.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-slate-500 dark:text-[#8B949E] py-8">
        No report data available
      </div>
    );
  }

  // Sort descending and take top categories
  const topCategories = [...categories]
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5); // Limit to top 5 for the ranking view

  return (
    <div className="space-y-4 mt-4">
      {topCategories.map((category, index) => (
        <div 
          key={category.name}
          className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-[#1F2937] border border-slate-100 dark:border-[#334155] transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 dark:bg-[#334155] text-sm font-bold text-slate-700 dark:text-[#F8FAFC]">
              {index + 1}
            </div>
            <div>
              <p className="font-medium text-slate-900 dark:text-[#F8FAFC]">{category.name}</p>
              <p className="text-xs text-slate-500 dark:text-[#94A3B8]">{category.percentage.toFixed(1)}% of total</p>
            </div>
          </div>
          <div className="text-right font-semibold text-slate-900 dark:text-[#F8FAFC]">
            {formatCurrency(category.amount)}
          </div>
        </div>
      ))}
    </div>
  );
};
