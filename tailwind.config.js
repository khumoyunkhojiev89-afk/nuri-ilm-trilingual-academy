/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { cream: '#FAF8F5', emerald: { DEFAULT: '#1B6B5A', dark: '#124A3E', soft: '#E3F0EC' }, gold: { DEFAULT: '#C89B3C', soft: '#F6EBD0' }, ink: '#23302D' },
      fontFamily: { arabic: ['"Amiri Quran"', '"Noto Naskh Arabic"', 'serif'], sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
