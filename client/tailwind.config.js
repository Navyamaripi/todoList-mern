/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Outfit"', 'sans-serif'],
        heading: ['"Outfit"', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f0fbf9',
          100: '#ccf0e8',
          200: '#99e0d1',
          300: '#66d1ba',
          400: '#33c1a3',
          500: '#318274',
          600: '#286b5f',
          700: '#1f534a',
          800: '#153c35',
          900: '#0c2420',
        },
        secondary: {
          50: '#fdf8f3',
          100: '#f9eadb',
          200: '#f3d0b2',
          300: '#ecb183',
          400: '#ea9e60',
          500: '#f0912d',
          600: '#d97d22',
          700: '#b4621a',
          800: '#924f1c',
          900: '#754118',
        }
      }
    },
  },
  plugins: [],
}
