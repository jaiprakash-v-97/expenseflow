import React from 'react';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading = false, children, disabled, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50";
    
    const variants = {
      primary: "bg-primary text-white shadow-sm hover:bg-primaryHover hover:shadow",
      secondary: "bg-slate-800 dark:bg-[#1F2937] text-white shadow-sm hover:bg-slate-900 dark:hover:bg-[#374151] hover:shadow",
      outline: "border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:bg-slate-50 dark:hover:bg-[#374151] hover:text-slate-900 dark:hover:text-[#F8FAFC] text-slate-700 dark:text-[#F8FAFC] shadow-sm",
      ghost: "bg-transparent hover:bg-slate-100 dark:hover:bg-[#1F2937] text-slate-700 dark:text-[#F8FAFC]",
      danger: "bg-red-500 text-white shadow-sm hover:bg-red-600 hover:shadow",
    };

    const sizes = {
      sm: "h-9 px-3 text-sm",
      md: "h-10 px-4 py-2",
      lg: "h-11 px-8 text-lg",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
