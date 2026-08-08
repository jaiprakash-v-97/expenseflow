import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PageHeader } from '../components/common/PageHeader';
import { ArrowLeft, Edit2, Trash2, Calendar, DollarSign, Tag, Clock } from 'lucide-react';
import { Button } from '../components/common/Button';
import { useExpenses } from '../hooks/useExpenses';
import { Expense } from '../types';
import { CategoryBadge } from '../components/common/CategoryBadge';
import { DeleteConfirmationModal } from '../components/common/DeleteConfirmationModal';
import { useCurrencyFormatter } from '../hooks/useCurrencyFormatter';
import { formatDate } from '../utils/date';

export const ExpenseDetails: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getExpenseById, deleteExpense } = useExpenses();
  const [expense, setExpense] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const formatCurrency = useCurrencyFormatter();

  useEffect(() => {
    const fetchExpense = async () => {
      if (id) {
        try {
          const data = await getExpenseById(id);
          if (data) {
            setExpense(data);
          } else {
            navigate('/expenses');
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

  const handleDeleteConfirm = async () => {
    if (!id) return;
    setIsDeleting(true);
    try {
      await deleteExpense(id);
      navigate('/expenses');
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  if (loading || !expense) {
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
        title="Expense Details" 
        description="Detailed view of this expense."
        action={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate(`/expenses/${id}/edit`)}>
              <Edit2 className="mr-2 h-4 w-4" /> Edit
            </Button>
            <Button variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200" onClick={() => setShowDeleteModal(true)}>
              <Trash2 className="mr-2 h-4 w-4" /> Delete
            </Button>
          </div>
        }
      />
      
      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-[#334155] shadow-card dark:shadow-dark-card mt-4 overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-[#334155] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">{expense.title}</h2>
            <div className="mt-2">
              <CategoryBadge category={expense.category} />
            </div>
          </div>
          <div className="text-3xl font-bold text-primary bg-primary/10 px-4 py-2 rounded-xl">
            {formatCurrency(expense.amount)}
          </div>
        </div>
        
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3 text-slate-600 dark:text-[#94A3B8]">
              <Calendar className="w-5 h-5 text-slate-400 dark:text-slate-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">Date</p>
                <p>{formatDate(expense.date)}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 text-slate-600 dark:text-[#94A3B8]">
              <Tag className="w-5 h-5 text-slate-400 dark:text-slate-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">Category</p>
                <p>{expense.category}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 text-slate-600 dark:text-[#94A3B8]">
              <DollarSign className="w-5 h-5 text-slate-400 dark:text-slate-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">Amount</p>
                <p>{formatCurrency(expense.amount)}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3 text-slate-600 dark:text-[#94A3B8]">
              <Clock className="w-5 h-5 text-slate-400 dark:text-slate-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">Created At</p>
                <p>{formatDate(expense.createdAt)}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 text-slate-600 dark:text-[#94A3B8]">
              <Clock className="w-5 h-5 text-slate-400 dark:text-slate-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">Last Updated</p>
                <p>{formatDate(expense.updatedAt)}</p>
              </div>
            </div>
          </div>
        </div>
        
        {expense.notes && (
          <div className="p-6 bg-slate-50 dark:bg-[#1F2937] border-t border-slate-100 dark:border-[#334155]">
            <h3 className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC] mb-2">Notes</h3>
            <p className="text-slate-600 dark:text-[#94A3B8] whitespace-pre-wrap">{expense.notes}</p>
          </div>
        )}
      </div>

      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteConfirm}
        isDeleting={isDeleting}
      />
    </div>
  );
};
