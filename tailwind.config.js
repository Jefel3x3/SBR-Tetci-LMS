/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f0fdf6',
          100: '#d1fae9',
          200: '#a3f4d1',
          300: '#6ee7b3',
          400: '#34d399',
          500: '#10B981',
          600: '#059669',
          700: '#2D6A4F',
          800: '#1B4332',
          900: '#0F2920',
        },
        amber: {
          400: '#fbbf24',
          500: '#F59E0B',
          600: '#d97706',
          700: '#b45309',
        },
      },
      boxShadow: {
        card: '0 2px 12px 0 rgba(0,0,0,0.07)',
        'card-hover': '0 8px 28px 0 rgba(0,0,0,0.13)',
      },
    },
  },
  plugins: [],
}


