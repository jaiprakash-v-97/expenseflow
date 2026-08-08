/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5",
        primaryHover: "#4338CA",
        secondary: "#0F172A",
        accent: "#10B981",
        background: "#F8FAFC",
        cards: "#FFFFFF",
        // Fintech Palette
        primaryGreen: "#4CAF50",
        secondaryGreen: "#E8F5E9",
        accentGreen: "#81C784",
        primaryBlue: "#2563EB",
        secondaryBlue: "#60A5FA",
        lightBlue: "#DBEAFE",
        fintechBg: "#F7FAF8",
        fintechBorder: "#DCE7E2",
        textPrimary: "#1E293B",
        textSecondary: "#64748B",
        // Modern SaaS Dark Palette
        darkBg: "#0F172A",
        darkCard: "#111827",
        darkSurface: "#1F2937",
        darkHover: "#374151",
        darkBorder: "#334155",
        darkInput: "#1E293B",
        darkTextPrimary: "#F8FAFC",
        darkTextSecondary: "#94A3B8",
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
        'dark-card': '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.25)',
        'dark-card-hover': '0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.3)',
        'fintech-card': '0 20px 50px -10px rgba(37, 99, 235, 0.07), 0 10px 30px -5px rgba(76, 175, 80, 0.08)',
        'fintech-button': '0 10px 20px -5px rgba(37, 99, 235, 0.35)',
        'fintech-button-hover': '0 14px 28px -5px rgba(37, 99, 235, 0.45)',
        'fintech-input-focus': '0 0 0 4px rgba(37, 99, 235, 0.12)',
      },
    },
  },
  plugins: [],
}
