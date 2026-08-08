import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SettingsCard } from './SettingsCard';
import { ShieldCheck, MonitorSmartphone } from 'lucide-react';
import { ToggleSwitch } from './ToggleSwitch';
import { Button } from '../common/Button';
import { useToast } from '../../hooks/useToast';

export const SecuritySettings: React.FC = () => {
  const { success } = useToast();
  const { t } = useTranslation();
  const [rememberMe, setRememberMe] = useState(true);

  const handleLogoutAll = () => {
    // Mock functionality
    success('Successfully logged out of all other sessions');
  };

  return (
    <SettingsCard 
      title={t('settings.security')} 
      icon={ShieldCheck} 
      description={t('settings.securityDesc')}
    >
      <div className="space-y-6 mt-4">
        <ToggleSwitch
          label="Remember Me"
          description="Keep me logged in on this device for 30 days."
          checked={rememberMe}
          onChange={setRememberMe}
        />
        
        <div className="pt-4 border-t border-slate-200 dark:border-[#334155]">
          <h4 className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC] mb-4">Active Sessions</h4>
          
          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-[#1F2937] rounded-xl border border-slate-200 dark:border-[#334155]">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <MonitorSmartphone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">Current Session</p>
                <p className="text-xs text-slate-500 dark:text-[#94A3B8]">Windows • Chrome • IP: 192.168.1.1</p>
              </div>
            </div>
            <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-medium rounded-full">
              Active Now
            </span>
          </div>
          
          <div className="mt-4 flex justify-end">
            <Button variant="outline" onClick={handleLogoutAll}>
              Log out of all other devices
            </Button>
          </div>
        </div>
      </div>
    </SettingsCard>
  );
};
