import { useSettings } from '../hooks/useSettings';

export function useChartTheme() {
  const { settings } = useSettings();
  
  const isDark = settings.theme === 'dark' || 
    (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  // Using hardcoded equivalents since context handles the global theme
  return {
    isDark,
    gridColor: isDark ? '#30363d' : '#e2e8f0',
    axisColor: isDark ? '#8b949e' : '#64748b',
    textColor: isDark ? '#8b949e' : '#64748b',
    tooltipBg: isDark ? '#161b22' : '#ffffff',
    tooltipBorder: isDark ? '#30363d' : '#e2e8f0',
    tooltipText: isDark ? '#e6edf3' : '#0f172a',
    tooltipColor: isDark ? '#e6edf3' : '#0f172a',
    legendColor: isDark ? '#8b949e' : '#475569',
    cursorFill: isDark ? '#21262d' : '#f1f5f9',
    tooltipCursor: isDark ? '#21262d' : '#f1f5f9',
  };
}
