/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
    colors: {
      cardBackground: "#5d699663",
      cardBorder: "#5d6996",
      white: "#eeeeee",
      purple: "#5d69be",
      gray: "#a8b2bbb9",
      red: "#ff6969c2",
      yellow: "#FCB53B",
      black: "#151515",
      donationBackground: "#58815785",
      donationBorder: "#a3b18a90",
      reportBackground: "#FFB22C90",
      reportBorder: "#FFB22C",
      telegramBackground: "#24A1DE85",
      telegramBorder: "#24A1DE",
      installaAppBackground: "#FFC94385",
      installaAppBorder: "#FFC943",
      transparent: "#00000000",
    },
  },
  plugins: [],
};
