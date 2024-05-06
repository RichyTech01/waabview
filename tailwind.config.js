/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App/*/.{js,jsx,ts,tsx}", "./App/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily:{
        Inter:["/App/Assets/Fonts/Inter/static/Inter-Regular.ttf"]
      }
    },
  },
  plugins: [],
}

