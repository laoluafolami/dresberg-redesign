/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#04081a',
        navy: { 950: '#04081a', 900: '#071026', 800: '#0a1a3f', 700: '#10265c' },
        brand: { DEFAULT: '#0d9488', bright: '#2dd4bf', deep: '#0f766e' },
        gold: '#f5b544',
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 60px rgba(45,212,191,0.35)',
        card: '0 24px 60px -24px rgba(2,8,30,0.65)',
      },
    },
  },
  plugins: [],
};
