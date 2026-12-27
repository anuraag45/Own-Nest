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
          glow: 'rgba(255, 107, 0, 0.25)',
          subtle: 'rgba(255, 107, 0, 0.1)',
        },
        brand: {
          sky: '#0284C7',
          'sky-light': '#E0F2FE',
          blue: '#2563EB',
          orange: '#FF6B00',
          'orange-hover': '#EA580C',
        },
        status: {
          success: '#16A34A',
          'success-bg': '#F0FDF4',
          warning: '#D97706',
          'warning-bg': '#FEF3C7',
          error: '#DC2626',
          'error-bg': '#FEF2F2',
          info: '#0284C7',
          'info-bg': '#E0F2FE',
        },
        text: {
          primary: '#0F172A',
          secondary: '#475569',
          muted: '#64748B',
          disabled: '#94A3B8',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 15px -3px rgba(2, 132, 199, 0.05)',
        'elevated': '0 10px 25px -4px rgba(15, 42, 74, 0.08)',
        'action-bar': '0 -4px 20px -2px rgba(15, 42, 74, 0.06)',
      },
      borderRadius: {
        'card': '20px',
        'badge': '9999px',
      }
    },
  },
  plugins: [],
}
