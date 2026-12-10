/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        leaf: { 50: '#f0f9f2', 100: '#dcf1e1', 200: '#bae3c6', 300: '#8dcea3', 400: '#5bb27b', 500: '#38965d', 600: '#277849', 700: '#1f603c', 800: '#1b4d32', 900: '#163f2a', 950: '#0b2317' },
        mint: '#e6f5ec',
        cream: '#fbf8f1',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      boxShadow: { soft: '0 1px 2px rgba(16,40,26,.04), 0 8px 24px -8px rgba(16,40,26,.10)' },
    },
  },
  plugins: [],
};
