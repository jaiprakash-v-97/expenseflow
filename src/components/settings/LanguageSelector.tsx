import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../../hooks/useSettings';
import { LanguageOption } from '../../types';
import { SettingsCard } from './SettingsCard';
import { Globe } from 'lucide-react';

const languages: { value: LanguageOption; label: string }[] = [
  { value: 'en', label: 'English (US)' },
  { value: 'hi', label: 'Hindi (हिंदी)' },
  { value: 'ta', label: 'Tamil (தமிழ்)' },
  { value: 'te', label: 'Telugu (తెలుగు)' },
  { value: 'ml', label: 'Malayalam (മലയാളം)' },
];

export const LanguageSelector: React.FC = () => {
  const { settings, updateSettings } = useSettings();
  const { t } = useTranslation();

  return (
    <SettingsCard 
      title={t('settings.language')} 
      icon={Globe} 
      description={t('settings.languageDesc')}
    >
      <div className="mt-2 relative">
        <select
          value={settings.language}
          onChange={(e) => updateSettings({ language: e.target.value as LanguageOption })}
          className="w-full bg-slate-50 dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] text-slate-900 dark:text-[#F8FAFC] rounded-xl px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all cursor-pointer shadow-sm"
        >
          {languages.map(lang => (
            <option key={lang.value} value={lang.value} className="bg-white dark:bg-[#111827] text-slate-900 dark:text-[#F8FAFC]">
              {lang.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </div>
      </div>
    </SettingsCard>
  );
};
