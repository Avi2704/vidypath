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
        indigo: {
          DEFAULT: '#1A1F6E',
          mid: '#2D3494',
          light: '#E8EAFF'
        },
        saffron: {
          DEFAULT: '#FF6B00',
          mid: '#FF9240',
          light: '#FFF0E5'
        },
        green: {
          DEFAULT: '#006A4E',
          light: '#E5F4EF'
        },
        cream: '#FFFBF7',
      },
      fontFamily: {
        heading: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
