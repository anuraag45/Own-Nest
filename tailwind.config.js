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
        background: {
          base: '#F0F6FC',
          surface1: '#FFFFFF',
          surface2: '#E4F0FB',
          surface3: '#D4E7F7',
        },
        border: {
          DEFAULT: '#D2E5F8',
          subtle: '#E2EFFB',
          highlight: '#B8D8F8',
        },
        accent: {
          DEFAULT: '#FF6B00',
          hover: '#EA580C',
          light: '#FFF4EB',
          border: '#FFD9BD',
        },
        brand: {
          sky: '#0284C7',
          'sky-light': '#E0F2FE',
          'sky-border': '#BAE6FD',
          blue: '#2563EB',
          orange: '#FF6B00',
          'orange-hover': '#EA580C',
          navy: '#0F2A4A',
        },
        status: {
          success: '#16A34A',
          'success-bg': '#F0FDF4',
          warning: '#D97706',
          'warning-bg': '#FEF3C7',
          error: '#DC2626',
          'error-bg': '#FEF2F2',
        },
        text: {
          primary: '#0F172A',
          secondary: '#475569',
          muted: '#64748B',
          disabled: '#94A3B8',
        }
      },
      fontFamily: {
        serif: ['Outfit', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'card': '20px',
        'btn': '12px',
        'badge': '9999px',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(2, 132, 199, 0.05)',
        'card': '0 4px 20px -2px rgba(15, 42, 74, 0.06), 0 2px 6px -1px rgba(15, 42, 74, 0.03)',
        'elevated': '0 12px 30px -4px rgba(15, 42, 74, 0.08), 0 4px 10px -2px rgba(15, 42, 74, 0.03)',
      }
    },
  },
  plugins: [],
}
