import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../../hooks/useSettings';
import { CurrencyOption } from '../../types';
import { SettingsCard } from './SettingsCard';
import { Coins } from 'lucide-react';

const currencies: { value: CurrencyOption; label: string; symbol: string }[] = [
  { value: 'INR', label: 'Indian Rupee', symbol: '₹' },
  { value: 'USD', label: 'US Dollar', symbol: '$' },
  { value: 'EUR', label: 'Euro', symbol: '€' },
];

export const CurrencySelector: React.FC = () => {
  const { settings, updateSettings } = useSettings();
  const { t } = useTranslation();

  return (
    <SettingsCard 
      title={t('settings.currency')} 
      icon={Coins} 
      description={t('settings.currencyDesc')}
    >
      <div className="space-y-4 mt-2">
        {currencies.map((currency) => (
          <label 
            key={currency.value} 
            className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
              settings.currency === currency.value 
                ? 'border-primary bg-primary/10' 
                : 'border-slate-200 dark:border-[#334155] hover:border-slate-300 dark:hover:border-[#475569] bg-slate-50 dark:bg-[#1F2937]'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                settings.currency === currency.value 
                  ? 'bg-primary text-white' 
                  : 'bg-slate-200 dark:bg-[#334155] text-slate-600 dark:text-[#94A3B8]'
              }`}>
                {currency.symbol}
              </div>
              <span className={`font-medium ${
                settings.currency === currency.value ? 'text-primary' : 'text-slate-700 dark:text-[#94A3B8]'
              }`}>
                {currency.label}
              </span>
            </div>
            <input 
              type="radio" 
              name="currency" 
              className="sr-only"
              checked={settings.currency === currency.value}
              onChange={() => updateSettings({ currency: currency.value })}
            />
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              settings.currency === currency.value ? 'border-primary' : 'border-slate-300 dark:border-slate-500'
            }`}>
              {settings.currency === currency.value && (
                <div className="w-2.5 h-2.5 rounded-full bg-primary" />
              )}
            </div>
          </label>
        ))}
      </div>
    </SettingsCard>
  );
};
