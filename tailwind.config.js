/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      white: "#eeeeee",
      black: "#151515",

      primary: "#5d69be",
      secondary: "#a8b2bbb9",
      foreground: "#eeeeee",
      mutedForeground: "#a8b2bb",
      background: "#151515",
      surface: "#5d699663",
      surfaceBorder: "#5d6996",
      border: "#5d6996",
      borderMuted: "#a8b2bb50",

      success: "#588157",
      successMuted: "#58815785",
      warning: "#FCB53B",
      warningMuted: "#FFB22C90",
      danger: "#ff6969",
      dangerMuted: "#ff6969c2",

      telegram: "#24A1DE",
      telegramMuted: "#24A1DE85",
    },
  },
  plugins: [],
};
