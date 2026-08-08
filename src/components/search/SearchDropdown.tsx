import React from 'react';
import { useSearch } from '../../hooks/useSearch';
import { SearchResultItem } from './SearchResultItem';

export const SearchDropdown: React.FC = () => {
  const { results, isSearching, query, setIsOpen } = useSearch();

  if (!query) return null;

  return (
    <div className="absolute top-full mt-2 w-full max-h-96 overflow-y-auto bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] rounded-2xl shadow-2xl z-50 overflow-hidden">
      {isSearching ? (
        <div className="p-4 text-center text-sm text-slate-500 dark:text-[#94A3B8]">
          <div className="w-5 h-5 border-2 border-slate-200 border-t-primary dark:border-[#334155] dark:border-t-primary rounded-full animate-spin mx-auto mb-2"></div>
          Searching...
        </div>
      ) : results.length > 0 ? (
        <div className="py-1">
          <div className="px-3 py-2 text-xs font-semibold text-slate-500 dark:text-[#94A3B8] uppercase tracking-wider bg-slate-50 dark:bg-[#1F2937]">
            Results ({results.length})
          </div>
          {results.map((expense) => (
            <SearchResultItem 
              key={expense.id} 
              expense={expense} 
              searchQuery={query}
              onClick={() => setIsOpen(false)}
            />
          ))}
        </div>
      ) : (
        <div className="p-4 text-center text-sm text-slate-500 dark:text-[#94A3B8]">
          No expenses found matching "{query}"
        </div>
      )}
    </div>
  );
};
