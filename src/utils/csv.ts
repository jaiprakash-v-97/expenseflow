import { Expense } from '../types';


export const exportExpensesToCSV = (expenses: Expense[]): boolean => {
  if (!expenses || expenses.length === 0) {
    return false;
  }

  try {
    // 1. Create Headers
    const headers = ['Date', 'Title', 'Category', 'Amount (₹)', 'Notes'];

    // 2. Format Data Rows
    const rows = expenses.map(expense => {
      return [
        expense.date,
        // Escape quotes and wrap in quotes to handle commas/newlines
        `"${(expense.title || '').replace(/"/g, '""')}"`,
        expense.category,
        expense.amount,
        `"${(expense.notes || '').replace(/"/g, '""')}"`
      ].join(',');
    });

    // 3. Combine headers and rows
    const csvContent = [headers.join(','), ...rows].join('\n');

    // 4. Create Blob and Download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const filename = `expense-report-${yyyy}-${mm}-${dd}.csv`;

    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return true;
  } catch (error) {
    console.error('Error exporting CSV:', error);
    return false;
  }
};
