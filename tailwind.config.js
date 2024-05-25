/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App/*/.{js,jsx,ts,tsx}", "./App/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily:{
        Medium:"Inter-Medium",
        Regular:"Inter-Regular",
        SemiBold:"Inter-SemiBold"
      }
    },
  },
  plugins: [],
}

