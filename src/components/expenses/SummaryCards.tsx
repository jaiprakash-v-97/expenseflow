import React from 'react';
import { useTranslation } from 'react-i18next';
import { useExpenses } from '../../hooks/useExpenses';
import { DollarSign, Calendar, Clock, CreditCard } from 'lucide-react';
import { useCurrencyFormatter } from '../../hooks/useCurrencyFormatter';

export const SummaryCards: React.FC = () => {
  const { totalExpenses, monthlyExpenses, todayExpenses, transactionCount } = useExpenses();
  const formatCurrency = useCurrencyFormatter();
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-[#334155] p-6 shadow-card dark:shadow-dark-card hover:border-slate-300 dark:hover:border-[#475569] transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-slate-500 dark:text-[#94A3B8]">{t('dashboard.totalExpenses')}</h3>
          <div className="p-2 bg-primary/10 rounded-xl text-primary">
            <DollarSign size={20} />
          </div>
        </div>
        <div className="text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
          {formatCurrency(totalExpenses)}
        </div>
        <p className="text-xs text-slate-400 dark:text-[#94A3B8] mt-1">{t('expenses.allTime')}</p>
      </div>

      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-[#334155] p-6 shadow-card dark:shadow-dark-card hover:border-slate-300 dark:hover:border-[#475569] transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-slate-500 dark:text-[#94A3B8]">{t('dashboard.currentMonth')}</h3>
          <div className="p-2 bg-blue-500/10 rounded-xl text-blue-500">
            <Calendar size={20} />
          </div>
        </div>
        <div className="text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
          {formatCurrency(monthlyExpenses)}
        </div>
        <p className="text-xs text-slate-400 dark:text-[#94A3B8] mt-1">{t('expenses.thisMonth')}</p>
      </div>

      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-[#334155] p-6 shadow-card dark:shadow-dark-card hover:border-slate-300 dark:hover:border-[#475569] transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-slate-500 dark:text-[#94A3B8]">{t('dashboard.todaysExpenses')}</h3>
          <div className="p-2 bg-orange-500/10 rounded-xl text-orange-500">
            <Clock size={20} />
          </div>
        </div>
        <div className="text-2xl font-bold text-slate-900 dark:text-[#F8FAFC] truncate">
          {formatCurrency(todayExpenses)}
        </div>
        <p className="text-xs text-slate-400 dark:text-[#94A3B8] mt-1">
          {t('expenses.today')}
        </p>
      </div>

      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-[#334155] p-6 shadow-card dark:shadow-dark-card hover:border-slate-300 dark:hover:border-[#475569] transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-slate-500 dark:text-[#94A3B8]">{t('dashboard.transactions')}</h3>
          <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-500">
            <CreditCard size={20} />
          </div>
        </div>
        <div className="text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
          {transactionCount}
        </div>
        <p className="text-xs text-slate-400 dark:text-[#94A3B8] mt-1">{t('dashboard.transactions')}</p>
      </div>
    </div>
  );
};
