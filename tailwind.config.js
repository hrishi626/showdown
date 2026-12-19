/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#07070a', 900: '#0d0d12', 800: '#15151d', 700: '#20202b', 600: '#2e2e3c' },
        lime: { DEFAULT: '#c6ff1a', dim: '#9bcc12' },
        violet: { glow: '#6d4cff' },
        azure: { glow: '#1f6bff' },
      },
      fontFamily: { sans: ['Archivo', 'system-ui', 'sans-serif'] },
      borderRadius: { card: '14px' },
    },
  },
  plugins: [],
}
