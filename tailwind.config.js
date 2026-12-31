/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FFFBEB',
          100: '#FFF3C4',
          200: '#FFE685',
          300: '#FFD747',
          400: '#FFC400', // Primary accent
          500: '#E6AF00',
          600: '#B88600',
          700: '#8A6200',
          800: '#5C4000',
          900: '#332300',
        },
        slate: {
          950: '#0B0F17',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 4px 20px -2px rgba(255, 196, 0, 0.4)',
        'card-soft': '0 10px 30px -5px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      }
    },
  },
  plugins: [],
}
