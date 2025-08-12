/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#007BFF",
          dark: "#1C1C1C"
        }
      },
      borderRadius: {
        lg: "8px",
        xl: "16px",
      }
    },
  },
  plugins: [],
};
