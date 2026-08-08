import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PageHeader } from '../components/common/PageHeader';
import { ExpenseForm } from '../components/expenses/ExpenseForm';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/common/Button';
import { useExpenses } from '../hooks/useExpenses';
import { Expense } from '../types';

export const EditExpense: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getExpenseById } = useExpenses();
  const [expense, setExpense] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExpense = async () => {
      if (id) {
        try {
          const data = await getExpenseById(id);
          if (data) {
            setExpense(data);
          } else {
            navigate('/expenses'); // redirect if not found
          }
        } catch (error) {
          console.error(error);
          navigate('/expenses');
        } finally {
          setLoading(false);
        }
      }
    };
    fetchExpense();
  }, [id, getExpenseById, navigate]);

  if (loading) {
    return <div className="py-12 text-center text-slate-500">Loading expense details...</div>;
  }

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
        title="Edit Expense" 
        description="Update your expense details."
      />
      
      <div className="bg-white dark:bg-[#111827] p-8 rounded-2xl border border-slate-200 dark:border-[#334155] shadow-card dark:shadow-dark-card mt-4 transition-all">
        {expense && (
          <ExpenseForm 
            initialData={expense}
            onSuccess={() => navigate('/expenses')}
            onCancel={() => navigate('/expenses')}
          />
        )}
      </div>
    </div>
  );
};
