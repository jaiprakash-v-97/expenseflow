import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PageHeader } from '../components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Plus, ArrowRight } from 'lucide-react';
import { useExpenses } from '../hooks/useExpenses';
import { SummaryCards } from '../components/expenses/SummaryCards';
import { ExpenseTable } from '../components/expenses/ExpenseTable';
import { ExpenseCharts } from '../components/expenses/ExpenseCharts';

export const Dashboard: React.FC = () => {
  const { expenses, isLoading } = useExpenses();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const recentExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 10);

  return (
    <div>
      <PageHeader 
        title={t('dashboard.title')} 
        description={t('dashboard.description')}
        action={
          <Button onClick={() => navigate('/expenses/new')}>
            <Plus className="mr-2 h-4 w-4" />
            {t('dashboard.addExpense')}
          </Button>
        }
      />
      
      <div className="mb-8">
        <SummaryCards />
      </div>

      <ExpenseCharts />

      <div className="grid gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{t('dashboard.recentTransactions')}</CardTitle>
            <Button variant="outline" size="sm" onClick={() => navigate('/expenses')}>
              {t('dashboard.viewAll')} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="py-8 text-center text-slate-500">Loading expenses...</div>
            ) : (
              <ExpenseTable expenses={recentExpenses} showPagination={false} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
