/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        pink: {
          50:  "#fff0f5",
          100: "#fce4ec",
          200: "#f8bbd0",
          300: "#f48fb1",
          400: "#f06292",
          500: "#e91e8c",
          600: "#ad1457",
          700: "#880e4f",
          800: "#4a0726",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
    },
  },
  plugins: [],
};