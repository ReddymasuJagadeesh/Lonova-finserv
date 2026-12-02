/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          // Exact Target Design (IMAGE 2) Tokens
          lavenderPrimary: '#C19BE8',
          deepLavender: '#622A83',
          mediumPurple: '#9669C6',
          softLavender: '#F2E8FC',
          lavenderSurface: '#E6D4F7',
          gold: '#D8B66E',
          antiqueGold: '#9E7428',
          goldLight: '#F6E6C1',
          ivory: '#FFFDF8',
          // Semantic aliases keeping all 19 routes unified
          navy: '#30183F',
          navyLight: '#622A83',
          primary: '#622A83',
          electric: '#9669C6',
          surface: '#F8F2FF',
          lavender: '#F2E8FC',
          ink: '#30213D',
          muted: '#776D82',
          mint: '#D8B66E',
          mintDark: '#9E7428',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        editorial: ['Plus Jakarta Sans', 'Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px -6px rgba(98, 42, 131, 0.10), 0 2px 6px 0 rgba(216, 182, 110, 0.12)',
        'card-hover': '0 22px 46px -12px rgba(98, 42, 131, 0.18), 0 8px 20px -4px rgba(216, 182, 110, 0.25)',
        'navy-glow': '0 16px 40px -10px rgba(98, 42, 131, 0.36)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
