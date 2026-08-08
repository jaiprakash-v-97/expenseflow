import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../../hooks/useSettings';
import { NotificationSettingsType } from '../../types';
import { SettingsCard } from './SettingsCard';
import { ToggleSwitch } from './ToggleSwitch';
import { Bell } from 'lucide-react';

export const NotificationSettings: React.FC = () => {
  const { settings, updateSettings } = useSettings();
  const { t } = useTranslation();

  const handleToggle = (key: keyof NotificationSettingsType) => (checked: boolean) => {
    updateSettings({
      notifications: {
        ...settings.notifications,
        [key]: checked,
      }
    });
  };

  return (
    <SettingsCard 
      title={t('settings.notifications')} 
      icon={Bell} 
      description={t('settings.notificationsDesc')}
    >
      <div className="space-y-6 mt-4">
        <ToggleSwitch
          label="Expense Notifications"
          description="Get notified when new expenses are added."
          checked={settings.notifications.expense}
          onChange={handleToggle('expense')}
        />
        
        <ToggleSwitch
          label="Report Notifications"
          description="Receive a detailed breakdown at the end of each month."
          checked={settings.notifications.report}
          onChange={handleToggle('report')}
        />
        
        <ToggleSwitch
          label="Profile Notifications"
          description="Get warnings for security or profile updates."
          checked={settings.notifications.profile}
          onChange={handleToggle('profile')}
        />
        
        <ToggleSwitch
          label="Email Notifications"
          description="Receive daily and weekly summaries via email."
          checked={settings.notifications.email}
          onChange={handleToggle('email')}
        />
      </div>
    </SettingsCard>
  );
};
