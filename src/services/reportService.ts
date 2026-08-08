import { DashboardStats, ReportData, ExpenseCategory } from '../types';

export const reportService = {
  getDashboardStats: async (): Promise<DashboardStats> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          totalExpenses: 1250.00,
          monthlyComparison: 12.5,
          recentActivity: 5,
          topCategory: ExpenseCategory.FOOD
        });
      }, 300);
    });
  },

  getReportData: async (): Promise<ReportData> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          categoryBreakdown: [
            { category: ExpenseCategory.FOOD, total: 450 },
            { category: ExpenseCategory.TRANSPORT, total: 150 },
            { category: ExpenseCategory.SHOPPING, total: 300 },
            { category: ExpenseCategory.BILLS, total: 350 },
          ],
          expenseTrend: [
            { date: '2026-08-01', amount: 100 },
            { date: '2026-08-02', amount: 50 },
            { date: '2026-08-03', amount: 200 },
            { date: '2026-08-04', amount: 75 },
            { date: '2026-08-05', amount: 125 },
          ],
          monthlySummary: [
            { month: 'May', total: 1100 },
            { month: 'Jun', total: 950 },
            { month: 'Jul', total: 1300 },
            { month: 'Aug', total: 1250 },
          ]
        });
      }, 300);
    });
  }
};
