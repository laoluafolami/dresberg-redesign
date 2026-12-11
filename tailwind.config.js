/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#fff9f0',
        cream: '#fff9f0',
        sand: '#ffefd9',
        deep: '#0c2b2b',
        coral: { DEFAULT: '#ff7a59', deep: '#e85d3d' },
        sun: { DEFAULT: '#ffb020', deep: '#f59e0b' },
        navy: { 950: '#04081a', 900: '#0b2e2b', 800: '#0a1a3f', 700: '#10265c' },
        brand: { DEFAULT: '#0d9488', bright: '#2dd4bf', deep: '#0f766e' },
        gold: '#f5b544',
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 12px 40px -8px rgba(255,122,89,0.55)',
        card: '0 24px 50px -20px rgba(12,43,43,0.18)',
      },
    },
  },
  plugins: [],
};
