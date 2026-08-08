import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Expense } from '../../types';
import { Edit2, Trash2, Eye, ChevronLeft, ChevronRight, ArrowUpDown, Trash } from 'lucide-react';
import { useExpenses } from '../../hooks/useExpenses';
import { useToast } from '../../hooks/useToast';
import { Link } from 'react-router-dom';
import { DeleteConfirmationModal } from '../common/DeleteConfirmationModal';
import { CategoryBadge } from '../common/CategoryBadge';
import { Button } from '../common/Button';
import { useCurrencyFormatter } from '../../hooks/useCurrencyFormatter';
import { formatDate } from '../../utils/date';

interface ExpenseTableProps {
  expenses: Expense[];
  showPagination?: boolean;
}

export const ExpenseTable: React.FC<ExpenseTableProps> = ({ expenses, showPagination = false }) => {
  const { deleteExpense, bulkDeleteExpenses, sortBy, setSortBy, sortOrder, setSortOrder } = useExpenses();
  const { success } = useToast();
  const formatCurrency = useCurrencyFormatter();
  const { t } = useTranslation();
  const [expenseToDelete, setExpenseToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);
  const [isBulkDeleting, setIsBulkDeleting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  React.useEffect(() => {
    setCurrentPage(1);
  }, [expenses]);

  const handleDeleteConfirm = async () => {
    if (!expenseToDelete) return;
    setIsDeleting(true);
    try {
      await deleteExpense(expenseToDelete);
      success('Expense deleted successfully');
      setExpenseToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSort = (field: 'date' | 'amount') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  // Pagination Logic
  const totalPages = Math.ceil(expenses.length / itemsPerPage);
  const currentExpenses = showPagination 
    ? expenses.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
    : expenses;

  const isAllSelected = currentExpenses.length > 0 && 
    currentExpenses.every((expense) => selectedIds.has(expense.id));

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const newSelected = new Set(selectedIds);
      currentExpenses.forEach(exp => newSelected.add(exp.id));
      setSelectedIds(newSelected);
    } else {
      const newSelected = new Set(selectedIds);
      currentExpenses.forEach(exp => newSelected.delete(exp.id));
      setSelectedIds(newSelected);
    }
  };

  const handleSelectOne = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const handleBulkDeleteConfirm = async () => {
    if (selectedIds.size === 0) return;
    setIsBulkDeleting(true);
    try {
      await bulkDeleteExpenses(Array.from(selectedIds));
      success('Expenses deleted successfully');
      setSelectedIds(new Set());
      setIsBulkDeleteModalOpen(false);
    } finally {
      setIsBulkDeleting(false);
    }
  };

  if (expenses.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500 dark:text-[#94A3B8] bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-[#334155] shadow-card dark:shadow-dark-card">
        {t('expenses.noExpenses')}
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-[#334155] shadow-card dark:shadow-dark-card overflow-hidden">
      {selectedIds.size > 0 && (
        <div className="bg-indigo-50/80 dark:bg-indigo-950/40 px-6 py-3 border-b border-slate-200 dark:border-[#334155] flex justify-between items-center transition-all">
          <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">
            {selectedIds.size} {t('expenses.selected')}
          </span>
          <Button 
            variant="danger" 
            size="sm" 
            onClick={() => setIsBulkDeleteModalOpen(true)}
          >
            <Trash size={16} className="mr-2" />
            {t('expenses.bulkDelete')}
          </Button>
        </div>
      )}
      <div className="overflow-x-auto w-full">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="bg-slate-50 dark:bg-[#1F2937] text-slate-600 dark:text-[#94A3B8] border-b border-slate-200 dark:border-[#334155]">
            <tr>
              <th className="px-6 py-4 w-12">
                <input
                  type="checkbox"
                  className="rounded border-slate-300 text-primary focus:ring-primary dark:border-[#334155] dark:bg-[#1E293B]"
                  checked={isAllSelected}
                  onChange={handleSelectAll}
                />
              </th>
              <th 
                className="px-6 py-4 font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-[#374151]/50 transition-colors"
                onClick={() => handleSort('date')}
              >
                <div className="flex items-center gap-1">
                  {t('expenses.date')} <ArrowUpDown size={14} className="text-slate-400 dark:text-slate-500" />
                </div>
              </th>
              <th className="px-6 py-4 font-semibold">{t('expenses.expenseTitle')}</th>
              <th className="px-6 py-4 font-semibold">{t('expenses.category')}</th>
              <th 
                className="px-6 py-4 font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-[#374151]/50 transition-colors"
                onClick={() => handleSort('amount')}
              >
                <div className="flex items-center gap-1">
                  {t('expenses.amount')} <ArrowUpDown size={14} className="text-slate-400 dark:text-slate-500" />
                </div>
              </th>
              <th className="px-6 py-4 font-semibold text-right">{t('expenses.actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-[#334155]">
            {currentExpenses.map((expense) => (
              <tr key={expense.id} className={`hover:bg-slate-50/70 dark:hover:bg-[#374151]/50 transition-colors ${selectedIds.has(expense.id) ? 'bg-indigo-50/50 dark:bg-indigo-900/20' : ''}`}>
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    className="rounded border-slate-300 text-primary focus:ring-primary dark:border-[#334155] dark:bg-[#1E293B]"
                    checked={selectedIds.has(expense.id)}
                    onChange={() => handleSelectOne(expense.id)}
                  />
                </td>
                <td className="px-6 py-4 text-slate-500 dark:text-[#94A3B8]">{formatDate(expense.date)}</td>
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-900 dark:text-[#F8FAFC]">{expense.title}</div>
                  {expense.notes && <div className="text-xs text-slate-400 dark:text-[#94A3B8] mt-1 truncate max-w-[200px]">{expense.notes}</div>}
                </td>
                <td className="px-6 py-4">
                  <CategoryBadge category={expense.category} />
                </td>
                <td className="px-6 py-4 font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  {formatCurrency(expense.amount)}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-1">
                    <Link
                      to={`/expenses/${expense.id}`}
                      className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <Eye size={16} />
                    </Link>
                    <Link
                      to={`/expenses/${expense.id}/edit`}
                      className="p-1.5 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={16} />
                    </Link>
                    <button
                      onClick={() => setExpenseToDelete(expense.id)}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showPagination && totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-200 dark:border-[#334155] px-6 py-4">
          <p className="text-sm text-slate-500 dark:text-[#94A3B8]">
            Showing <span className="font-medium text-slate-900 dark:text-[#F8FAFC]">{(currentPage - 1) * itemsPerPage + 1}</span> to{' '}
            <span className="font-medium text-slate-900 dark:text-[#F8FAFC]">
              {Math.min(currentPage * itemsPerPage, expenses.length)}
            </span>{' '}
            of <span className="font-medium text-slate-900 dark:text-[#F8FAFC]">{expenses.length}</span> results
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft size={16} />
            </Button>
            <span className="text-sm font-medium text-slate-600 dark:text-[#F8FAFC] px-2">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      )}

      <DeleteConfirmationModal
        isOpen={!!expenseToDelete}
        onClose={() => setExpenseToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isDeleting={isDeleting}
      />
      
      <DeleteConfirmationModal
        isOpen={isBulkDeleteModalOpen}
        onClose={() => setIsBulkDeleteModalOpen(false)}
        onConfirm={handleBulkDeleteConfirm}
        isDeleting={isBulkDeleting}
        title="Delete Multiple Expenses"
        message={`Are you sure you want to delete ${selectedIds.size} selected expenses? This action cannot be undone.`}
      />
    </div>
  );
};
