/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        park: {
          50: '#f2f9f5',
          100: '#e1f2e7',
          200: '#c5e5d1',
          300: '#9bcfb0',
          400: '#6bb288',
          500: '#469567',
          600: '#347851',
          700: '#2a6042',
          800: '#234d36',
          900: '#1d402d',
          950: '#0e2319',
        },
        earth: {
          50: '#fbf8f5',
          100: '#f5efe6',
          200: '#eadbc9',
          300: '#dcbfa3',
          400: '#cc9e7b',
          500: '#bf825a',
          600: '#b16f4e',
          700: '#935840',
          800: '#774738',
          900: '#613c31',
        }
      }
    },
  },
  plugins: [],
}
