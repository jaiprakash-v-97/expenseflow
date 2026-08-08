import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SettingsCard } from './SettingsCard';
import { Database, Download, Upload, AlertTriangle } from 'lucide-react';
import { Button } from '../common/Button';
import { ConfirmationModal } from './ConfirmationModal';
import { useToast } from '../../hooks/useToast';
import { useAuth } from '../../contexts/AuthContext';

export const DataManagementCard: React.FC = () => {
  const { success, error: toastError } = useToast();
  const { t } = useTranslation();
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const { logout } = useAuth();

  const handleExport = () => {
    try {
      const expenses = localStorage.getItem('expenseflow_expenses');
      const settings = localStorage.getItem('expenseflow_settings');
      const data = { expenses: expenses ? JSON.parse(expenses) : [], settings: settings ? JSON.parse(settings) : {} };
      
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `expenseflow_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      success('Data exported successfully');
    } catch (error) {
      toastError('Failed to export data');
    }
  };

  const handleImport = () => {
    // Mock import for now as file system access requires more complex UI
    toastError('Import feature coming soon!');
  };

  const handleReset = () => {
    // Clear everything
    localStorage.removeItem('expenseflow_expenses');
    localStorage.removeItem('expenseflow_settings');
    localStorage.removeItem('expenseflow_user');
    localStorage.removeItem('expenseflow_token');
    
    success('All data has been erased');
    
    // Slight delay so toast is visible before redirect
    setTimeout(() => {
      logout();
    }, 1500);
  };

  return (
    <>
      <SettingsCard 
        title={t('settings.dataManagement')} 
        icon={Database} 
        description={t('settings.dataManagementDesc')}
      >
        <div className="space-y-4 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="w-full justify-center" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
            <Button variant="outline" className="w-full justify-center" onClick={handleImport}>
              <Upload className="w-4 h-4 mr-2" />
              Import Data
            </Button>
          </div>
          
          <div className="pt-6 border-t border-slate-200 dark:border-slate-700/50 mt-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-red-400">Danger Zone</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Permanently delete your account and all data.
                </p>
              </div>
              <Button 
                variant="danger" 
                onClick={() => setIsResetModalOpen(true)}
              >
                <AlertTriangle className="w-4 h-4 mr-2" />
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      </SettingsCard>

      <ConfirmationModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirm={handleReset}
        title="Delete Account"
        message="Are you completely sure you want to delete your account? This action is irreversible and will permanently erase all your expenses, settings, and profile data. You will be logged out."
        confirmText="Yes, Delete Account"
        isDangerous={true}
      />
    </>
  );
};
