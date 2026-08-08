import React from 'react';
import { useCurrencyFormatter } from '../../hooks/useCurrencyFormatter';
import { formatDate } from '../../utils/date';
import { Expense } from '../../types';
import { Edit2, Trash2 } from 'lucide-react';
import { useExpenses } from '../../hooks/useExpenses';
import { useToast } from '../../hooks/useToast';

interface ExpenseCardProps {
  expense: Expense;
  onEdit: (expense: Expense) => void;
}

export const ExpenseCard: React.FC<ExpenseCardProps> = ({ expense, onEdit }) => {
  const { deleteExpense } = useExpenses();
  const { success } = useToast();
  const formatCurrency = useCurrencyFormatter();

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      await deleteExpense(id);
      success('Expense deleted successfully');
    }
  };



  return (
    <div className="bg-white dark:bg-[#161B22] rounded-xl border border-slate-100 dark:border-[#30363D] p-4 shadow-card hover:shadow-card-hover transition-shadow duration-300 mb-3">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-medium text-secondary dark:text-[#E6EDF3]">{expense.title}</h3>
          <span className="text-xs text-slate-500 dark:text-[#8B949E]">{formatDate(expense.date)}</span>
        </div>
        <div className="text-right">
          <div className="font-bold text-secondary dark:text-[#E6EDF3]">{formatCurrency(expense.amount)}</div>
          <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary mt-1">
            {expense.category}
          </span>
        </div>
      </div>
      
      {expense.notes && (
        <p className="text-sm text-slate-500 dark:text-[#8B949E] mt-2 line-clamp-2">
          {expense.notes}
        </p>
      )}

      <div className="flex justify-end gap-3 mt-4 pt-3 border-t border-slate-100 dark:border-[#30363D]">
        <button
          onClick={() => onEdit(expense)}
          className="flex items-center text-xs text-slate-500 dark:text-[#8B949E] hover:text-primary transition-colors"
        >
          <Edit2 size={14} className="mr-1" /> Edit
        </button>
        <button
          onClick={() => handleDelete(expense.id)}
          className="flex items-center text-xs text-slate-500 dark:text-[#8B949E] hover:text-red-500 transition-colors"
        >
          <Trash2 size={14} className="mr-1" /> Delete
        </button>
      </div>
    </div>
  );
};
