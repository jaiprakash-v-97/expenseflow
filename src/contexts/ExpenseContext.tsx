import React, { createContext, useState, useEffect } from 'react';
import { Expense, ExpenseCategory } from '../types';
import { expenseService } from '../services/expenseService';

export interface ExpenseContextType {
  expenses: Expense[];
  filteredExpenses: Expense[];
  isLoading: boolean;
  addExpense: (expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateExpense: (id: string, updates: Partial<Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>>) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  bulkDeleteExpenses: (ids: string[]) => Promise<void>;
  getExpenseById: (id: string) => Expense | undefined;
  sortBy: 'date' | 'amount';
  setSortBy: (by: 'date' | 'amount') => void;
  sortOrder: 'asc' | 'desc';
  setSortOrder: (order: 'asc' | 'desc') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  categoryFilter: ExpenseCategory | 'All';
  setCategoryFilter: (category: ExpenseCategory | 'All') => void;
  dateFilter: string;
  setDateFilter: (date: string) => void;
  totalExpenses: number;
  monthlyExpenses: number;
  todayExpenses: number;
  transactionCount: number;
  categoryBreakdown: { category: string; value: number }[];
}

export const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const ExpenseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ExpenseCategory | 'All'>('All');
  const [dateFilter, setDateFilter] = useState('');

  useEffect(() => {
    const loadExpenses = async () => {
      try {
        const data = await expenseService.getExpenses();
        setExpenses(data);
      } catch (error) {
        console.error('Failed to load expenses', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadExpenses();
  }, []);

  const addExpense = async (expenseData: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newExpense = await expenseService.addExpense(expenseData);
    setExpenses(prev => [newExpense, ...prev]);
  };

  const updateExpense = async (id: string, updates: Partial<Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>>) => {
    const updated = await expenseService.updateExpense(id, updates);
    setExpenses(prev => prev.map(e => (e.id === id ? updated : e)));
  };

  const deleteExpense = async (id: string) => {
    await expenseService.deleteExpense(id);
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const bulkDeleteExpenses = async (ids: string[]) => {
    await expenseService.bulkDeleteExpenses(ids);
    setExpenses(prev => prev.filter(e => !ids.includes(e.id)));
  };

  const getExpenseById = (id: string) => expenses.find(e => e.id === id);

  const filteredExpenses = expenses.filter(e => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = !query || 
      e.title.toLowerCase().includes(query) || 
      (e.notes && e.notes.toLowerCase().includes(query));

    const matchesCategory = !categoryFilter || 
      (categoryFilter as string) === 'All' || 
      (categoryFilter as string) === 'all' || 
      e.category === categoryFilter;

    let matchesDate = true;
    if (dateFilter && dateFilter !== 'all' && dateFilter !== 'All') {
      const eDate = new Date(e.date);
      const now = new Date();
      const todayStr = now.toISOString().split('T')[0];

      if (dateFilter === 'today') {
        matchesDate = e.date === todayStr;
      } else if (dateFilter === 'this_week' || dateFilter === 'thisWeek') {
        const day = now.getDay();
        const diff = now.getDate() - day + (day === 0 ? -6 : 1); // Monday
        const startOfWeek = new Date(now.getFullYear(), now.getMonth(), diff);
        startOfWeek.setHours(0, 0, 0, 0);
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(endOfWeek.getDate() + 6);
        endOfWeek.setHours(23, 59, 59, 999);
        matchesDate = eDate >= startOfWeek && eDate <= endOfWeek;
      } else if (dateFilter === 'this_month' || dateFilter === 'thisMonth') {
        matchesDate = eDate.getMonth() === now.getMonth() && eDate.getFullYear() === now.getFullYear();
      } else if (dateFilter === 'last_month' || dateFilter === 'lastMonth') {
        const lastMonth = now.getMonth() === 0 ? 11 : now.getMonth() - 1;
        const lastYear = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
        matchesDate = eDate.getMonth() === lastMonth && eDate.getFullYear() === lastYear;
      } else if (dateFilter === 'this_year' || dateFilter === 'thisYear') {
        matchesDate = eDate.getFullYear() === now.getFullYear();
      } else {
        matchesDate = e.date === dateFilter;
      }
    }

    return matchesSearch && matchesCategory && matchesDate;
  });

  const sortedExpenses = [...filteredExpenses].sort((a, b) => {
    if (sortBy === 'date') {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    } else {
      return sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount;
    }
  });

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  
  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];
  const monthlyExpenses = expenses
    .filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((sum, e) => sum + e.amount, 0);

  const todayExpenses = expenses
    .filter(e => e.date === todayStr)
    .reduce((sum, e) => sum + e.amount, 0);

  const transactionCount = expenses.length;

  const categoryMap: Record<string, number> = {};
  expenses.forEach(e => {
    categoryMap[e.category] = (categoryMap[e.category] || 0) + e.amount;
  });

  const categoryBreakdown = Object.entries(categoryMap).map(([category, value]) => ({
    category,
    value
  }));

  return (
    <ExpenseContext.Provider value={{
      expenses,
      filteredExpenses: sortedExpenses,
      isLoading,
      addExpense,
      updateExpense,
      deleteExpense,
      bulkDeleteExpenses,
      getExpenseById,
      sortBy,
      setSortBy,
      sortOrder,
      setSortOrder,
      searchQuery,
      setSearchQuery,
      categoryFilter,
      setCategoryFilter,
      dateFilter,
      setDateFilter,
      totalExpenses,
      monthlyExpenses,
      todayExpenses,
      transactionCount,
      categoryBreakdown
    }}>
      {children}
    </ExpenseContext.Provider>
  );
};
