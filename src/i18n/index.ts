import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import hi from './locales/hi.json';
import ta from './locales/ta.json';
import te from './locales/te.json';
import ml from './locales/ml.json';

const getInitialLanguage = (): string => {
  try {
    const settingsStr = localStorage.getItem('expenseflow_settings');
    if (settingsStr) {
      const parsed = JSON.parse(settingsStr);
      if (parsed?.language) return parsed.language;
    }
    const standaloneLang = localStorage.getItem('expenseflow_language');
    if (standaloneLang) return standaloneLang;
  } catch (e) {
    console.error('Failed to read language preference:', e);
  }
  return 'en';
};

const initialLanguage = getInitialLanguage();

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      hi: { translation: hi },
      ta: { translation: ta },
      te: { translation: te },
      ml: { translation: ml },
    },
    lng: initialLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already escapes values
    },
  });

export default i18n;
