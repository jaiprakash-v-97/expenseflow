export interface User {
  id: string;
  email: string;
  name: string;
  role?: string;
  avatar?: string;
  createdAt?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export enum ExpenseCategory {
  FOOD = 'Food',
  TRANSPORT = 'Transport',
  SHOPPING = 'Shopping',
  BILLS = 'Bills',
  ENTERTAINMENT = 'Entertainment',
  HEALTHCARE = 'Healthcare',
  EDUCATION = 'Education',
  TRAVEL = 'Travel',
  OTHER = 'Other'
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string; // ISO format YYYY-MM-DD
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalExpenses: number;
  monthlyComparison: number;
  recentActivity: number;
  topCategory: ExpenseCategory | null;
}

export interface ReportData {
  categoryBreakdown: { category: ExpenseCategory; total: number }[];
  expenseTrend: { date: string; amount: number }[];
  monthlySummary: { month: string; total: number }[];
}

export interface Settings {
  theme: 'light' | 'dark' | 'system';
  language: string;
  currency: string;
  notifications: {
    email: boolean;
    expense: boolean;
    report: boolean;
    profile: boolean;
  };
}

export type CurrencyOption = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'AUD' | 'CAD' | 'CHF' | 'CNY' | 'INR';
export type LanguageOption = 'en' | 'hi' | 'ta' | 'te' | 'ml';
export type ThemeOption = 'light' | 'dark' | 'system';
export interface NotificationSettingsType {
  email: boolean;
  expense: boolean;
  report: boolean;
  profile: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  type: string;
}
