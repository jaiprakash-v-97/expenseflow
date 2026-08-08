import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageHeader } from '../components/common/PageHeader';
import { CurrencySelector } from '../components/settings/CurrencySelector';
import { ThemeSelector } from '../components/settings/ThemeSelector';
import { NotificationSettings } from '../components/settings/NotificationSettings';
import { LanguageSelector } from '../components/settings/LanguageSelector';
import { SecuritySettings } from '../components/settings/SecuritySettings';
import { DataManagementCard } from '../components/settings/DataManagementCard';

export const Settings: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      <PageHeader 
        title={t('settings.title')} 
        description={t('settings.description')}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column */}
        <div className="space-y-6">
          <CurrencySelector />
          <ThemeSelector />
          <LanguageSelector />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <NotificationSettings />
          <SecuritySettings />
          <DataManagementCard />
        </div>
      </div>
    </div>
  );
};
