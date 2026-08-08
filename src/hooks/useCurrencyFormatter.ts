import { useSettings } from './useSettings';

export const useCurrencyFormatter = () => {
  const { settings } = useSettings();
  
  return (amount: number) => {
    const locales: Record<string, string> = {
      INR: 'en-IN',
      USD: 'en-US',
      EUR: 'en-IE',
    };
    
    const currencyCode = settings?.currency || 'USD';
    const locale = locales[currencyCode] || 'en-US';

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
      maximumFractionDigits: 2,
    }).format(amount);
  };
};
