/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Georgia', 'serif'],
        'body': ['system-ui', 'sans-serif'],
        'sinhala': ['Noto Sans Sinhala', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#fef3e6',
          100: '#fce3c1',
          200: '#f9d197',
          300: '#f6be6c',
          400: '#f4ae4c',
          500: '#f19e2c',
          600: '#ef9627',
          700: '#ec8b21',
          800: '#ea811b',
          900: '#e66f10',
        },
        secondary: {
          50: '#e8f5f1',
          100: '#c5e6dd',
          200: '#9fd6c6',
          300: '#79c5af',
          400: '#5cb99d',
          500: '#3fac8c',
          600: '#39a584',
          700: '#319b79',
          800: '#29926f',
          900: '#1b815c',
        },
      },
    },
  },
  plugins: [],
}
