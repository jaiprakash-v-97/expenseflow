import React from 'react';
import { useTranslation } from 'react-i18next';
import { ExpenseCategory } from '../../types';

interface FilterPanelProps {
  categoryFilter: ExpenseCategory | 'All';
  dateFilter: string;
  onCategoryChange: (category: ExpenseCategory | 'All') => void;
  onDateChange: (dateFilter: string) => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  categoryFilter,
  dateFilter,
  onCategoryChange,
  onDateChange,
}) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-slate-700 dark:text-[#F8FAFC]">{t('expenses.category')}:</label>
        <select
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value as ExpenseCategory | 'All')}
          className="rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#1E293B] text-slate-900 dark:text-[#F8FAFC] px-3.5 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm"
        >
          <option value="All">{t('expenses.allCategories')}</option>
          {Object.values(ExpenseCategory).map((category) => (
            <option key={category} value={category}>
              {t(`categories.${category}`, { defaultValue: category })}
            </option>
          ))}
        </select>
      </div>
      
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-slate-700 dark:text-[#F8FAFC]">{t('expenses.date')}:</label>
        <select
          value={dateFilter}
          onChange={(e) => onDateChange(e.target.value)}
          className="rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#1E293B] text-slate-900 dark:text-[#F8FAFC] px-3.5 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm"
        >
          <option value="all">{t('expenses.allTime')}</option>
          <option value="today">{t('expenses.today')}</option>
          <option value="this_week">{t('expenses.thisWeek')}</option>
          <option value="this_month">{t('expenses.thisMonth')}</option>
          <option value="last_month">{t('reports.monthlyTrend')}</option>
          <option value="this_year">{t('expenses.thisYear')}</option>
        </select>
      </div>
    </div>
  );
};
