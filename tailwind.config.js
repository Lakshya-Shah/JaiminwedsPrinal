/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: "#FDFCF9",
          100: "#FAF8F4",
          200: "#F3EFE7",
          300: "#E8E1D3",
        },
        sage: {
          50: "#F2F5F2",
          100: "#E4EBE5",
          200: "#C8D5CB",
          500: "#5E7264",
          600: "#4A5D50",
          700: "#39483E",
        },
        ink: {
          900: "#1F2421",
          700: "#454D47",
          500: "#636C65",
        },
        gold: {
          100: "#F7F1E3",
          300: "#DFC99B",
          500: "#B59457",
          700: "#8B6F38",
        },
        crimson: {
          700: "#7A1822",
          800: "#5E1018",
        },
      },
      fontFamily: {
        cinzel: ['"Cinzel"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        playfair: ['"Playfair Display"', 'serif'],
        script: ['"Alex Brush"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
