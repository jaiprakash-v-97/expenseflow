import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PageHeader } from '../components/common/PageHeader';
import { Button } from '../components/common/Button';
import { Plus, Download } from 'lucide-react';
import { useExpenses } from '../hooks/useExpenses';
import { ExpenseTable } from '../components/expenses/ExpenseTable';
import { SearchBar } from '../components/common/SearchBar';
import { FilterPanel } from '../components/expenses/FilterPanel';
import { exportExpensesToCSV } from '../utils/csv';

export const Expenses: React.FC = () => {
  const { 
    filteredExpenses, 
    isLoading,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    dateFilter,
    setDateFilter
  } = useExpenses();
  
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div>
      <PageHeader 
        title={t('expenses.title')} 
        description={t('expenses.description')}
        action={
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => exportExpensesToCSV(filteredExpenses)}>
              <Download className="mr-2 h-4 w-4" />
              {t('reports.exportCsv')}
            </Button>
            <Button onClick={() => navigate('/expenses/new')}>
              <Plus className="mr-2 h-4 w-4" />
              {t('expenses.addExpense')}
            </Button>
          </div>
        }
      />
      
      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-[#334155] p-5 mb-6 shadow-card dark:shadow-dark-card flex flex-col md:flex-row gap-4 items-start md:items-center justify-between transition-all">
        <SearchBar 
          value={searchQuery} 
          onChange={setSearchQuery} 
          placeholder={t('expenses.searchPlaceholder')}
        />
        <FilterPanel 
          categoryFilter={categoryFilter}
          dateFilter={dateFilter}
          onCategoryChange={setCategoryFilter}
          onDateChange={setDateFilter}
        />
      </div>

      <div className="mb-8">
        {isLoading ? (
          <div className="py-12 text-center text-slate-500">Loading expenses...</div>
        ) : (
          <ExpenseTable expenses={filteredExpenses} showPagination={true} />
        )}
      </div>
    </div>
  );
};
