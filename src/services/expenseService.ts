import { Expense } from '../types';
import { api } from './api';
import { getLocalStorageItem, setLocalStorageItem } from '../utils/localStorage';

const STORAGE_KEY = 'expenseflow_expenses';

const normalizeExpense = (item: any): Expense => ({
  ...item,
  id: item._id || item.id || `exp-${Date.now()}`,
  date: item.date ? (typeof item.date === 'string' ? item.date.split('T')[0] : new Date(item.date).toISOString().split('T')[0]) : new Date().toISOString().split('T')[0],
  createdAt: item.createdAt || new Date().toISOString(),
  updatedAt: item.updatedAt || new Date().toISOString(),
});

const getPersistedExpenses = (): Expense[] => {
  return getLocalStorageItem<Expense[]>(STORAGE_KEY, []);
};

const savePersistedExpenses = (expenses: Expense[]) => {
  setLocalStorageItem(STORAGE_KEY, expenses);
};

export const expenseService = {
  getExpenses: async (): Promise<Expense[]> => {
    try {
      const response = await api.get<{ success: boolean; data: any[] }>('/expenses');
      const data = response.data.data.map(normalizeExpense);
      savePersistedExpenses(data);
      return data;
    } catch (error) {
      console.warn('Backend server offline/unreachable, reading expenses from local persistence:', error);
      return getPersistedExpenses();
    }
  },

  getExpenseById: async (id: string): Promise<Expense | undefined> => {
    try {
      const response = await api.get<{ success: boolean; data: any }>(`/expenses/${id}`);
      return normalizeExpense(response.data.data);
    } catch (error) {
      const expenses = getPersistedExpenses();
      return expenses.find((e) => e.id === id);
    }
  },

  addExpense: async (expenseData: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>): Promise<Expense> => {
    try {
      const response = await api.post<{ success: boolean; data: any }>('/expenses', expenseData);
      const newExpense = normalizeExpense(response.data.data);
      const existing = getPersistedExpenses();
      savePersistedExpenses([newExpense, ...existing.filter(e => e.id !== newExpense.id)]);
      return newExpense;
    } catch (error) {
      console.warn('Backend server offline/unreachable, saving expense to local storage:', error);
      const newExpense: Expense = {
        ...expenseData,
        id: `exp-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      const existing = getPersistedExpenses();
      savePersistedExpenses([newExpense, ...existing]);
      return newExpense;
    }
  },

  updateExpense: async (id: string, updates: Partial<Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Expense> => {
    try {
      const response = await api.put<{ success: boolean; data: any }>(`/expenses/${id}`, updates);
      const updatedExpense = normalizeExpense(response.data.data);
      const existing = getPersistedExpenses();
      savePersistedExpenses(existing.map(e => (e.id === id ? updatedExpense : e)));
      return updatedExpense;
    } catch (error) {
      console.warn('Backend server offline/unreachable, updating expense locally:', error);
      const existing = getPersistedExpenses();
      const index = existing.findIndex(e => e.id === id);
      if (index === -1) throw new Error('Expense not found');
      const updatedExpense = {
        ...existing[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      existing[index] = updatedExpense;
      savePersistedExpenses(existing);
      return updatedExpense;
    }
  },

  deleteExpense: async (id: string): Promise<void> => {
    try {
      await api.delete(`/expenses/${id}`);
    } catch (error) {
      console.warn('Backend server offline/unreachable, deleting expense locally:', error);
    } finally {
      const existing = getPersistedExpenses();
      savePersistedExpenses(existing.filter(e => e.id !== id));
    }
  },

  bulkDeleteExpenses: async (ids: string[]): Promise<void> => {
    try {
      await Promise.all(ids.map(id => api.delete(`/expenses/${id}`)));
    } catch (error) {
      console.warn('Backend server offline/unreachable, bulk deleting expenses locally:', error);
    } finally {
      const existing = getPersistedExpenses();
      savePersistedExpenses(existing.filter(e => !ids.includes(e.id)));
    }
  }
};
