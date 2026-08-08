import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/common/PageHeader';
import { ExpenseForm } from '../components/expenses/ExpenseForm';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/common/Button';

export const AddExpense: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-3xl mx-auto">
      <Button 
        variant="outline" 
        size="sm" 
        onClick={() => navigate('/expenses')}
        className="mb-4"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Expenses
      </Button>
      
      <PageHeader 
        title="Add Expense" 
        description="Record a new expense."
      />
      
      <div className="bg-white dark:bg-[#111827] p-8 rounded-2xl border border-slate-200 dark:border-[#334155] shadow-card dark:shadow-dark-card mt-4 transition-all">
        <ExpenseForm 
          onSuccess={() => navigate('/expenses')}
          onCancel={() => navigate('/expenses')}
        />
      </div>
    </div>
  );
};
