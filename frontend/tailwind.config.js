/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#E44F2B",
        dark: "#F1EEE6",
        offwhite: "#1D211D",
        accent: "#E44F2B",
        forest: { DEFAULT: "#1D211D", soft: "#252B26", light: "#343A33" },
        cream: "#F1EEE6",
        leaf: "#F5C0AD",
      },
      fontFamily: {
        display: ["Barlow Condensed", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
