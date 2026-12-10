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
        brand: {
          50: '#f0f8ff',
          100: '#e0f1fe',
          200: '#b9e2fd',
          300: '#7cc7fb',
          400: '#34a7f4',
          500: '#0093dd', // Warna Biru Resmi Logo SMPN 4 Tarogong Kidul
          600: '#007bbd',
          700: '#02629a',
          800: '#06537f',
          900: '#0b4568',
          950: '#062c44',
        },
        navy: {
          800: '#0e2439',
          900: '#091827',
          950: '#050f1a',
        },
        mint: {
          50: '#f0fdf9',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
        amberGold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#f1cd09', // Warna Kuning/Emas Resmi Logo
          500: '#d97706',
          600: '#b45309',
        },
        crimson: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#da251c', // Aksen Merah Resmi Logo SMPN 4
          600: '#b91c1c',
          700: '#991b1b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Outfit', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(15, 23, 42, 0.04)',
        'soft': '0 4px 20px -2px rgba(15, 118, 110, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.04)',
        'elevated': '0 20px 35px -10px rgba(15, 23, 42, 0.1), 0 8px 16px -6px rgba(15, 118, 110, 0.06)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.85 },
        }
      }
    },
  },
  plugins: [],
}
