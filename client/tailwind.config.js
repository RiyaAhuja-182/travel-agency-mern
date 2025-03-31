/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#F3705C',
          dark: '#DC6450',
        },
        secondary: {
          DEFAULT: '#84563F',
          light: '#F8AB58',
        }
      },
      fontFamily: {
        dosis: ['Dosis', 'sans-serif'],
        nanum: ['Nanum Gothic', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
