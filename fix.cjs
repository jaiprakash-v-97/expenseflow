const fs = require('fs');

let typesContent = fs.readFileSync('src/types/index.ts', 'utf8');
if (!typesContent.includes('CurrencyOption')) {
  const newTypes = `
export type CurrencyOption = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'AUD' | 'CAD' | 'CHF' | 'CNY' | 'INR';
export type LanguageOption = 'en' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'ru' | 'zh' | 'ja' | 'ko';
export type ThemeOption = 'light' | 'dark' | 'system';
export interface NotificationSettingsType {
  email: boolean;
  push: boolean;
  monthlyReport: boolean;
}
`;
  fs.writeFileSync('src/types/index.ts', typesContent + newTypes);
}

let notif = fs.readFileSync('src/components/settings/NotificationSettings.tsx', 'utf8');
notif = notif.replace(/import \{ useSettings, NotificationSettings as NotificationSettingsType \} from '\.\.\/\.\.\/hooks\/useSettings';/g, 
  "import { useSettings } from '../../hooks/useSettings';\nimport { NotificationSettingsType } from '../../types';");
notif = notif.replace(/reminders/g, 'push');
notif = notif.replace(/reports/g, 'monthlyReport');
notif = notif.replace(/alerts/g, 'push');
fs.writeFileSync('src/components/settings/NotificationSettings.tsx', notif);

let curr = fs.readFileSync('src/components/settings/CurrencySelector.tsx', 'utf8');
curr = curr.replace(/import \{ useSettings, CurrencyOption \} from '\.\.\/\.\.\/hooks\/useSettings';/g,
  "import { useSettings } from '../../hooks/useSettings';\nimport { CurrencyOption } from '../../types';");
fs.writeFileSync('src/components/settings/CurrencySelector.tsx', curr);

let lang = fs.readFileSync('src/components/settings/LanguageSelector.tsx', 'utf8');
lang = lang.replace(/import \{ useSettings, LanguageOption \} from '\.\.\/\.\.\/hooks\/useSettings';/g,
  "import { useSettings } from '../../hooks/useSettings';\nimport { LanguageOption } from '../../types';");
fs.writeFileSync('src/components/settings/LanguageSelector.tsx', lang);

let theme = fs.readFileSync('src/components/settings/ThemeSelector.tsx', 'utf8');
theme = theme.replace(/import \{ useSettings, ThemeOption \} from '\.\.\/\.\.\/hooks\/useSettings';/g,
  "import { useSettings } from '../../hooks/useSettings';\nimport { ThemeOption } from '../../types';");
fs.writeFileSync('src/components/settings/ThemeSelector.tsx', theme);
