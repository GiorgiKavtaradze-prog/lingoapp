/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fef3e2",
          100: "#fde4b9",
          200: "#fbc98f",
          300: "#f9ae65",
          400: "#f7933b",
          500: "#f67811",
          600: "#c5620d",
          700: "#944c0a",
          800: "#633606",
          900: "#312003",
        },
        secondary: {
          50: "#e8f4f8",
          100: "#c5e0eb",
          200: "#9fccde",
          300: "#79b8d1",
          400: "#54a4c4",
          500: "#2f90b7",
          600: "#267293",
          700: "#1c546f",
          800: "#12364b",
          900: "#091928",
        },
      },
      fontFamily: {
        "space-mono": ["SpaceMono", "monospace"],
      },
    },
  },
  plugins: [],
};
