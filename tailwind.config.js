/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { pink: "#ffc0cb" }
      },
      boxShadow: {
        glow: "0 0 30px rgba(255, 192, 203, 0.5)"
      }
    },
  },
  plugins: [],
}