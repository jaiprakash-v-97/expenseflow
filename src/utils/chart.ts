import { Expense } from '../types';

export interface MonthlyTrendData {
  name: string;
  amount: number;
}

export const getMonthlyExpenseTrend = (expenses: Expense[]): MonthlyTrendData[] => {
  const currentYear = new Date().getFullYear();
  
  // Initialize array for all 12 months with 0 amount
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const trendData: Record<string, MonthlyTrendData> = {};
  
  months.forEach(month => {
    trendData[month] = { name: month, amount: 0 };
  });

  expenses.forEach(expense => {
    const expenseDate = new Date(expense.date);
    // Only process expenses from the current year (or we can process all and just take the month, 
    // but typically trend is for current year)
    if (expenseDate.getFullYear() === currentYear) {
      const monthName = months[expenseDate.getMonth()];
      if (trendData[monthName]) {
        trendData[monthName].amount += expense.amount;
      }
    }
  });

  return months.map(month => trendData[month]);
};

export const getDynamicExpenseTrend = (expenses: Expense[]): MonthlyTrendData[] => {
  if (expenses.length === 0) return [];

  // Sort expenses by date ascending to figure out the range
  const sorted = [...expenses].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  const startDate = new Date(sorted[0].date);
  const endDate = new Date(sorted[sorted.length - 1].date);
  
  const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const trendData: Record<string, MonthlyTrendData> = {};
  
  if (diffDays <= 31) {
    // If range is a month or less, group by day
    expenses.forEach(expense => {
      const d = new Date(expense.date);
      const label = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
      if (!trendData[label]) {
        trendData[label] = { name: label, amount: 0 };
      }
      trendData[label].amount += expense.amount;
    });

    // Ensure all dates between start and end are present for continuity
    const curr = new Date(startDate);
    curr.setHours(0,0,0,0);
    const end = new Date(endDate);
    end.setHours(23,59,59,999);
    
    while (curr <= end) {
      const label = curr.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
      if (!trendData[label]) {
        trendData[label] = { name: label, amount: 0 };
      }
      curr.setDate(curr.getDate() + 1);
    }
  } else {
    // Group by month and year
    expenses.forEach(expense => {
      const d = new Date(expense.date);
      const label = d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
      if (!trendData[label]) {
        trendData[label] = { name: label, amount: 0 };
      }
      trendData[label].amount += expense.amount;
    });

    // Ensure all months between start and end are present
    const curr = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
    const end = new Date(endDate.getFullYear(), endDate.getMonth(), 1);

    while (curr <= end) {
      const label = curr.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
      if (!trendData[label]) {
        trendData[label] = { name: label, amount: 0 };
      }
      curr.setMonth(curr.getMonth() + 1);
    }
  }

  // Convert to array and sort chronologically based on name label matching the dataset
  // Since we already populated them dynamically, we just sort them by parsing the date back or using the original chronological order.
  return Object.values(trendData).sort((a, b) => {
    // For days: "12 Oct"
    // For months: "Oct '23"
    // Date.parse can handle "12 Oct" and "Oct 23"
    // "Oct 23" is better than "Oct '23" for parsing
    const dateA = new Date(a.name.replace("'", "20"));
    const dateB = new Date(b.name.replace("'", "20"));
    return dateA.getTime() - dateB.getTime();
  });
};
