/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0ee25d',
        surface: '#f0f2f1',
        ink: '#3a3136',
      },
    },
  },
  plugins: [],
};

