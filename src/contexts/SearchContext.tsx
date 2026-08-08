import React, { createContext, useState, useEffect } from 'react';
import { Expense } from '../types';
import { useExpenses } from '../hooks/useExpenses';

export interface SearchContextType {
  query: string;
  setQuery: (query: string) => void;
  results: Expense[];
  isSearching: boolean;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<Expense[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  
  const { expenses } = useExpenses();

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timeoutId = setTimeout(() => {
      const lowerQuery = query.toLowerCase();
      const filtered = expenses.filter(e => 
        e.title.toLowerCase().includes(lowerQuery) ||
        e.category.toLowerCase().includes(lowerQuery) ||
        (e.notes && e.notes.toLowerCase().includes(lowerQuery)) ||
        e.amount.toString().includes(lowerQuery)
      ).slice(0, 10);
      setResults(filtered);
      setIsSearching(false);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query, expenses]);

  return (
    <SearchContext.Provider value={{ query, setQuery, results, isSearching, isOpen, setIsOpen }}>
      {children}
    </SearchContext.Provider>
  );
};
