/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#f0f9ff',
        cream: '#f0f9ff',
        sand: '#e0f2fe',
        deep: '#082f49',
        coral: { DEFAULT: '#0ea5e9', deep: '#0284c7' },
        sun: { DEFAULT: '#38bdf8', deep: '#0ea5e9' },
        navy: { 950: '#04081a', 900: '#0c4a6e', 800: '#0a1a3f', 700: '#10265c' },
        brand: { DEFAULT: '#0284c7', bright: '#38bdf8', deep: '#0369a1' },
        gold: '#0284c7',
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 12px 40px -8px rgba(14,165,233,0.45)',
        card: '0 24px 50px -20px rgba(8,47,73,0.18)',
      },
    },
  },
  plugins: [],
};
