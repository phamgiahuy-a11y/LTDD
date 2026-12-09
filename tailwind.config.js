/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        shopee: {
          DEFAULT: '#EE4D2D',
          50: '#FEF3F0',
          100: '#FDE4DD',
          200: '#FBC5B8',
          300: '#F79F8B',
          400: '#F26D51',
          500: '#EE4D2D',
          600: '#D93A1B',
          700: '#B42E14',
          800: '#8F2510',
          900: '#6B1C0C',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
