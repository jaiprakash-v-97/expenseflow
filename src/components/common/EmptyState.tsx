import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] p-8 text-center bg-slate-50/50 dark:bg-[#1F2937]/30 rounded-2xl border border-dashed border-slate-300 dark:border-[#334155]">
      <div className="w-16 h-16 bg-slate-100 dark:bg-[#1F2937] text-slate-400 dark:text-[#94A3B8] rounded-full flex items-center justify-center mb-6 shadow-sm">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-semibold text-slate-900 dark:text-[#F8FAFC] mb-2">{title}</h3>
      <p className="text-slate-500 dark:text-[#94A3B8] max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
