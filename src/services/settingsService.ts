import { Settings } from '../types';
import { getLocalStorageItem, setLocalStorageItem } from '../utils/localStorage';

const SETTINGS_KEY = 'expenseflow_settings';

const defaultSettings: Settings = {
  theme: 'system',
  language: 'en',
  currency: 'USD',
  notifications: {
    email: true,
    expense: true,
    report: true,
    profile: false
  }
};

export const settingsService = {
  getSettings: async (): Promise<Settings> => {
    return new Promise((resolve) => {
      const stored = getLocalStorageItem<Settings>(SETTINGS_KEY, defaultSettings);
      // Simulate API call
      setTimeout(() => resolve(stored), 200);
    });
  },

  updateSettings: async (updates: Partial<Settings>): Promise<Settings> => {
    return new Promise((resolve) => {
      const current = getLocalStorageItem<Settings>(SETTINGS_KEY, defaultSettings);
      const updated = { ...current, ...updates };
      setLocalStorageItem(SETTINGS_KEY, updated);
      
      // Simulate API call
      setTimeout(() => resolve(updated), 200);
    });
  }
};
