/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EEF2FF",
          100: "#E0E7FF",
          200: "#C7D2FE",
          300: "#A5B4FC",
          400: "#818CF8",
          500: "#6366F1",
          600: "#4F46E5",
          700: "#4338CA",
          800: "#3730A3",
          900: "#312E81"
        },
        accent: {
          400: "#F472B6",
          500: "#EC4899",
          600: "#DB2777"
        }
      },
      boxShadow: {
        card: "0 10px 25px rgba(2,6,23,0.08)"
      }
    },
  },
  plugins: [],
}
