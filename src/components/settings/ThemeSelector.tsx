import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../../hooks/useSettings';
import { ThemeOption } from '../../types';
import { SettingsCard } from './SettingsCard';
import { Palette, Sun, Moon, Monitor } from 'lucide-react';

export const ThemeSelector: React.FC = () => {
  const { settings, updateSettings } = useSettings();
  const { t } = useTranslation();

  const themes: { value: ThemeOption; label: string; icon: React.ElementType }[] = [
    { value: 'light', label: t('settings.light'), icon: Sun },
    { value: 'dark', label: t('settings.dark'), icon: Moon },
    { value: 'system', label: t('settings.system'), icon: Monitor },
  ];

  return (
    <SettingsCard 
      title={t('settings.theme')} 
      icon={Palette} 
      description={t('settings.themeDesc')}
    >
      <div className="grid grid-cols-3 gap-3 mt-2">
        {themes.map((theme) => {
          const Icon = theme.icon;
          const isActive = settings.theme === theme.value;
          
          return (
            <button
              key={theme.value}
              onClick={() => updateSettings({ theme: theme.value })}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                isActive 
                  ? 'border-primary bg-primary/10' 
                  : 'border-slate-200 dark:border-[#334155] hover:border-slate-300 dark:hover:border-[#475569] bg-slate-50 dark:bg-[#1F2937]'
              }`}
            >
              <Icon className={`w-6 h-6 mb-2 ${isActive ? 'text-primary' : 'text-slate-400'}`} />
              <span className={`text-sm font-medium ${isActive ? 'text-primary' : 'text-slate-600 dark:text-[#94A3B8]'}`}>
                {theme.label}
              </span>
            </button>
          );
        })}
      </div>
    </SettingsCard>
  );
};
