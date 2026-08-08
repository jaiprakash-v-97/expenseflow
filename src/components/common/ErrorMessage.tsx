import React from 'react';
import { AlertCircle } from 'lucide-react';
import { cn } from '../../utils/cn';

interface ErrorMessageProps {
  message?: string | null;
  className?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, className }) => {
  if (!message) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      className={cn(
        "flex items-start gap-2.5 p-3.5 rounded-xl text-sm bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 transition-all",
        className
      )}
    >
      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
      <span className="font-medium leading-relaxed">{message}</span>
    </div>
  );
};
