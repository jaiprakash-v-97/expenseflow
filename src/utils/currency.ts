export const formatCurrency = (amount: number) => {
  // Read currency preference dynamically from localStorage
  // This allows SettingsContext to update the currency globally
  const savedSettings = localStorage.getItem('expenseflow_settings');
  let currency = 'INR';
  
  if (savedSettings) {
    try {
      const parsed = JSON.parse(savedSettings);
      if (parsed.currency) {
        currency = parsed.currency;
      }
    } catch (e) {
      // Ignore parse error, use default INR
    }
  }

  // Map currency code to a locale to get correct formatting
  const locales: Record<string, string> = {
    INR: 'en-IN',
    USD: 'en-US',
    EUR: 'en-IE', // Using IE for Euro format without overriding with other locales' defaults
  };

  const locale = locales[currency] || 'en-IN';

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 2,
  }).format(amount);
};
