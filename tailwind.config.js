/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brandPink: "#ff6eb5",
        brandPinkDark: "#f02686",
        brandGold: "#f4c26b",
      },
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        sans: ["system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
