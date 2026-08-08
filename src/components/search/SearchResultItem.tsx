import React from 'react';
import { Expense } from '../../types';
import { useNavigate } from 'react-router-dom';
import { useCurrencyFormatter } from '../../hooks/useCurrencyFormatter';
interface Props {
  expense: Expense;
  searchQuery: string;
  onClick: () => void;
}

export const SearchResultItem: React.FC<Props> = ({ expense, searchQuery, onClick }) => {
  const navigate = useNavigate();
  const formatCurrency = useCurrencyFormatter();

  const handleClick = () => {
    onClick();
    navigate(`/expenses/${expense.id}`);
  };

  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <>
        {parts.map((part, index) =>
          part.toLowerCase() === highlight.toLowerCase() ? (
            <span key={index} className="bg-yellow-200 dark:bg-yellow-900/50 text-slate-900 dark:text-white font-medium">
              {part}
            </span>
          ) : (
            <span key={index}>{part}</span>
          )
        )}
      </>
    );
  };

  return (
    <button
      onClick={handleClick}
      className="w-full text-left p-3.5 hover:bg-slate-50 dark:hover:bg-[#1F2937] transition-colors flex justify-between items-center group border-b border-slate-100 dark:border-[#334155] last:border-0"
    >
      <div>
        <h4 className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC] group-hover:text-primary transition-colors">
          {highlightText(expense.title, searchQuery)}
        </h4>
        <p className="text-xs text-slate-500 dark:text-[#94A3B8] mt-1 flex items-center gap-2">
          <span className="px-2 py-0.5 bg-slate-100 dark:bg-[#1F2937] rounded-md text-slate-600 dark:text-[#94A3B8]">
            {highlightText(expense.category, searchQuery)}
          </span>
          <span>{expense.date}</span>
        </p>
      </div>
      <div className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
        {formatCurrency(expense.amount)}
      </div>
    </button>
  );
};
