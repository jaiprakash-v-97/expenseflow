import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '../common/Card';
import { useCurrencyFormatter } from '../../hooks/useCurrencyFormatter';
import { Wallet, Activity, Calendar, Hash, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface ReportSummaryCardsProps {
  totalExpenses: number;
  currentMonthExpenses: number;
  averageMonthlySpending: number;
  totalTransactions: number;
  trend: 'up' | 'down' | 'neutral';
  trendPercentage?: number;
}

export const ReportSummaryCards: React.FC<ReportSummaryCardsProps> = ({
  totalExpenses,
  currentMonthExpenses,
  averageMonthlySpending,
  totalTransactions,
  trend,
  trendPercentage = 0,
}) => {
  const formatCurrency = useCurrencyFormatter();
  const { t } = useTranslation();

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between space-y-0 pb-2">
            <p className="text-sm font-medium text-slate-500 dark:text-[#94A3B8]">{t('dashboard.totalExpenses')}</p>
            <Wallet className="h-4 w-4 text-slate-500 dark:text-[#94A3B8]" />
          </div>
          <div className="flex items-baseline space-x-2">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
              {formatCurrency(totalExpenses)}
            </h2>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between space-y-0 pb-2">
            <p className="text-sm font-medium text-slate-500 dark:text-[#94A3B8]">{t('dashboard.currentMonth')}</p>
            <Calendar className="h-4 w-4 text-slate-500 dark:text-[#94A3B8]" />
          </div>
          <div className="flex items-baseline space-x-2">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
              {formatCurrency(currentMonthExpenses)}
            </h2>
          </div>
          <div className="mt-1 flex items-center text-xs">
            {trend === 'up' ? (
              <span className="text-red-500 flex items-center">
                <ArrowUpRight className="mr-1 h-3 w-3" />
                +{trendPercentage.toFixed(1)}%
              </span>
            ) : trend === 'down' ? (
              <span className="text-emerald-500 flex items-center">
                <ArrowDownRight className="mr-1 h-3 w-3" />
                {trendPercentage.toFixed(1)}%
              </span>
            ) : (
              <span className="text-slate-400">No change</span>
            )}
            <span className="text-slate-500 dark:text-[#94A3B8] ml-1">{t('dashboard.fromLastMonth')}</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between space-y-0 pb-2">
            <p className="text-sm font-medium text-slate-500 dark:text-[#94A3B8]">{t('reports.avgMonthlySpending')}</p>
            <Activity className="h-4 w-4 text-slate-500 dark:text-[#94A3B8]" />
          </div>
          <div className="flex items-baseline space-x-2">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
              {formatCurrency(averageMonthlySpending)}
            </h2>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between space-y-0 pb-2">
            <p className="text-sm font-medium text-slate-500 dark:text-[#94A3B8]">{t('dashboard.transactions')}</p>
            <Hash className="h-4 w-4 text-slate-500 dark:text-[#94A3B8]" />
          </div>
          <div className="flex items-baseline space-x-2">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
              {totalTransactions}
            </h2>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
