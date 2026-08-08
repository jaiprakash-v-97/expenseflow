import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { PageHeader } from '../components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { useExpenses } from '../hooks/useExpenses';
import { DateRangeFilter, DateRangeOption } from '../components/reports/DateRangeFilter';
import { ReportSummaryCards } from '../components/reports/ReportSummaryCards';
import { ExpenseTrendChart } from '../components/reports/ExpenseTrendChart';
import { CategoryBreakdownChart } from '../components/reports/CategoryBreakdownChart';
import { TopCategoryList } from '../components/reports/TopCategoryList';
import { TopExpensesList } from '../components/reports/TopExpensesList';
import { ExportButtons } from '../components/reports/ExportButtons';

export const Reports: React.FC = () => {
  const { expenses, isLoading } = useExpenses();
  const { t } = useTranslation();
  const [selectedRange, setSelectedRange] = useState<DateRangeOption>('thisMonth');
  const [customRange, setCustomRange] = useState({ 
    start: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0], 
    end: new Date().toISOString().split('T')[0] 
  });

  const filteredExpenses = useMemo(() => {
    let now = new Date();
    let startDate = new Date();

    switch (selectedRange) {
      case 'all':
        startDate = new Date(0);
        now = new Date(8640000000000000);
        break;
      case 'today':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        now.setHours(23, 59, 59, 999);
        break;
      case 'thisWeek': {
        const day = now.getDay();
        const diff = now.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
        startDate = new Date(now.setDate(diff));
        startDate.setHours(0, 0, 0, 0);
        now = new Date(); // Reset mutated now
        now.setHours(23, 59, 59, 999);
        break;
      }
      case 'thisMonth':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        now.setHours(23, 59, 59, 999);
        break;
      case 'lastMonth':
        startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        now = new Date(now.getFullYear(), now.getMonth(), 0);
        now.setHours(23, 59, 59, 999);
        break;
      case 'thisYear':
        startDate = new Date(now.getFullYear(), 0, 1);
        now.setHours(23, 59, 59, 999);
        break;
      case 'custom':
        startDate = new Date(customRange.start);
        now.setTime(new Date(customRange.end).getTime());
        // set to end of day
        now.setHours(23, 59, 59, 999);
        break;
    }

    return expenses.filter(e => {
      const d = new Date(e.date);
      return d >= startDate && d <= now;
    });
  }, [expenses, selectedRange, customRange]);

  // Derived state for summary cards
  const summaryData = useMemo(() => {
    const total = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
    const count = filteredExpenses.length;
    
    // Monthly calculation
    const currentMonthExpenses = expenses
      .filter(e => {
        const d = new Date(e.date);
        const now = new Date();
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      })
      .reduce((sum, e) => sum + e.amount, 0);

    const lastMonthExpenses = expenses
      .filter(e => {
        const d = new Date(e.date);
        const now = new Date();
        const lastMonth = now.getMonth() === 0 ? 11 : now.getMonth() - 1;
        const lastYear = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
        return d.getMonth() === lastMonth && d.getFullYear() === lastYear;
      })
      .reduce((sum, e) => sum + e.amount, 0);

    let trendPercentage = 0;
    if (lastMonthExpenses > 0) {
      trendPercentage = ((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100;
    }
    const trend = trendPercentage > 0 ? 'up' : trendPercentage < 0 ? 'down' : 'neutral';

    // Group by month for avg
    const months = new Set(filteredExpenses.map(e => e.date.substring(0, 7)));
    const avgMonthly = months.size > 0 ? total / months.size : 0;

    return {
      total,
      count,
      currentMonthExpenses,
      avgMonthly,
      trend: trend as 'up' | 'down' | 'neutral',
      trendPercentage: Math.abs(trendPercentage)
    };
  }, [filteredExpenses, expenses]);

  // Derived state for category breakdown and top categories
  const categoryData = useMemo(() => {
    const grouped = filteredExpenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);

    const total = summaryData.total || 1; // avoid division by zero
    
    return Object.entries(grouped)
      .map(([name, value]) => ({
        name,
        value,
        amount: value,
        percentage: (value / total) * 100
      }))
      .sort((a, b) => b.value - a.value);
  }, [filteredExpenses, summaryData.total]);

  const getDateRangeLabel = () => {
    switch(selectedRange) {
      case 'all': return 'All Time';
      case 'today': return 'Today';
      case 'thisWeek': return 'This Week';
      case 'thisMonth': return 'This Month';
      case 'lastMonth': return 'Last Month';
      case 'thisYear': return 'This Year';
      case 'custom': return `${customRange.start} to ${customRange.end}`;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <PageHeader 
          title={t('reports.title')} 
          description={t('reports.description')}
        />
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <DateRangeFilter 
            selectedRange={selectedRange} 
            onChange={setSelectedRange} 
            customRange={customRange}
            onCustomRangeChange={setCustomRange}
          />
          <ExportButtons 
            expenses={filteredExpenses} 
            dateRangeLabel={getDateRangeLabel()} 
            summary={{
              totalExpenses: summaryData.total,
              transactions: summaryData.count,
              topCategory: categoryData[0]?.name || 'N/A'
            }}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64 text-slate-500">
          Loading report data...
        </div>
      ) : (
        <>
          <ReportSummaryCards 
            totalExpenses={summaryData.total}
            currentMonthExpenses={summaryData.currentMonthExpenses}
            averageMonthlySpending={summaryData.avgMonthly}
            totalTransactions={summaryData.count}
            trend={summaryData.trend}
            trendPercentage={summaryData.trendPercentage}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>{t('reports.monthlyTrend')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div id="expense-trend-chart" className="w-full bg-transparent">
                  <ExpenseTrendChart expenses={filteredExpenses} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t('reports.categoryBreakdown')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div id="category-breakdown-chart" className="flex flex-col h-full bg-transparent w-full">
                  <CategoryBreakdownChart data={categoryData} />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{t('reports.topCategories')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <TopCategoryList categories={categoryData} />
                </CardContent>
              </Card>
            </div>
            
            <div className="lg:col-span-2">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{t('reports.topExpenses')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <TopExpensesList expenses={filteredExpenses} />
                </CardContent>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
