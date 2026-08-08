import React from 'react';

export type DateRangeOption = 'all' | 'today' | 'thisWeek' | 'thisMonth' | 'lastMonth' | 'thisYear' | 'custom';

interface DateRangeFilterProps {
  selectedRange: DateRangeOption;
  onChange: (range: DateRangeOption) => void;
  customRange?: { start: string; end: string };
  onCustomRangeChange?: (range: { start: string; end: string }) => void;
}

export const DateRangeFilter: React.FC<DateRangeFilterProps> = ({
  selectedRange,
  onChange,
  customRange,
  onCustomRangeChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <select
        value={selectedRange}
        onChange={(e) => onChange(e.target.value as DateRangeOption)}
        className="px-3.5 py-2 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-[#334155] rounded-xl text-slate-900 dark:text-[#F8FAFC] text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm"
      >
        <option value="all">All Time</option>
        <option value="today">Today</option>
        <option value="thisWeek">This Week</option>
        <option value="thisMonth">This Month</option>
        <option value="lastMonth">Last Month</option>
        <option value="thisYear">This Year</option>
        <option value="custom">Custom Range</option>
      </select>

      {selectedRange === 'custom' && customRange && onCustomRangeChange && (
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={customRange.start}
            onChange={(e) =>
              onCustomRangeChange({ ...customRange, start: e.target.value })
            }
            className="px-3.5 py-2 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-[#334155] rounded-xl text-slate-900 dark:text-[#F8FAFC] text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm"
          />
          <span className="text-slate-500 dark:text-[#94A3B8]">to</span>
          <input
            type="date"
            value={customRange.end}
            onChange={(e) =>
              onCustomRangeChange({ ...customRange, end: e.target.value })
            }
            className="px-3.5 py-2 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-[#334155] rounded-xl text-slate-900 dark:text-[#F8FAFC] text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm"
          />
        </div>
      )}
    </div>
  );
};
