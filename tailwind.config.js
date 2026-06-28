/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wasabi: {
          DEFAULT: "#A7E92F",
          dark: "#8ec324",
        },
        taco: {
          DEFAULT: "#FFD43B",
          dark: "#e5bd2d",
        },
        salmon: {
          DEFAULT: "#FF7A3D",
          dark: "#e0632b",
        },
        nori: {
          DEFAULT: "#132118",
          light: "#1e3325",
        },
        chili: {
          DEFAULT: "#FF3B30",
          dark: "#d62e25",
        },
        avocado: {
          DEFAULT: "#5EC85E",
          dark: "#4cb04c",
        },
        cream: {
          DEFAULT: "#FFF6E5",
          dark: "#faecd2",
        },
      },
      fontFamily: {
        heading: ["Fredoka", "sans-serif"],
        body: ["Nunito", "sans-serif"],
      },
      boxShadow: {
        'playful': '4px 4px 0px 0px #132118',
        'playful-lg': '8px 8px 0px 0px #132118',
        'playful-hover': '2px 2px 0px 0px #132118',
        'soft': '0 10px 30px rgba(19, 33, 24, 0.05)',
        'soft-lg': '0 20px 40px rgba(19, 33, 24, 0.08)',
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '24px',
        '4xl': '32px',
      }
    },
  },
  plugins: [],
}
