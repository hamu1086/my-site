/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        enji: "#8B1538",
        kin: "#C5A059",
        kon: "#1a2744",
        sumi: "#1c1917",
      },
      fontFamily: {
        mincho: [
          "var(--font-noto-serif)",
          "Yu Mincho",
          "YuMincho",
          "Hiragino Mincho ProN",
          "Noto Serif JP",
          "serif",
        ],
      },
    },
  },
  plugins: [],
};
