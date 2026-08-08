const fs = require('fs');

let charts = fs.readFileSync('src/components/expenses/ExpenseCharts.tsx', 'utf8');
charts = charts.replace('item.amount', 'item.value');
fs.writeFileSync('src/components/expenses/ExpenseCharts.tsx', charts);

let lang = fs.readFileSync('src/components/settings/LanguageSelector.tsx', 'utf8');
lang = lang.replace("id: 'English'", "id: 'en'").replace("id: 'Hindi'", "id: 'hi'");
fs.writeFileSync('src/components/settings/LanguageSelector.tsx', lang);

let types = fs.readFileSync('src/types/index.ts', 'utf8');
types = types.replace("'zh' | 'ja' | 'ko';", "'zh' | 'ja' | 'ko' | 'hi';");
fs.writeFileSync('src/types/index.ts', types);
