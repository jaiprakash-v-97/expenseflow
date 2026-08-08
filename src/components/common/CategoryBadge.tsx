import React from 'react';
import { ExpenseCategory } from '../../types';

interface CategoryBadgeProps {
  category: ExpenseCategory | string;
}

const getCategoryColor = (category: string) => {
  switch (category) {
    case ExpenseCategory.FOOD: return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
    case ExpenseCategory.TRANSPORT: return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
    case ExpenseCategory.SHOPPING: return 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400';
    case ExpenseCategory.BILLS: return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    case ExpenseCategory.ENTERTAINMENT: return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
    case ExpenseCategory.HEALTHCARE: return 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400';
    case ExpenseCategory.EDUCATION: return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400';
    case ExpenseCategory.TRAVEL: return 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400';
    default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
  }
};

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({ category }) => {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getCategoryColor(category)}`}>
      {category}
    </span>
  );
};
