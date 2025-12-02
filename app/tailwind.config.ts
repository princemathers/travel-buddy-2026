import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "cream-base": "#F9F8F3",
        "warm-gold": {
          DEFAULT: "#C1AA7F",
          50: "#fdfbf7",
          100: "#faf6ed",
          200: "#f5eedb",
          300: "#ede2c3",
          400: "#e3d1a6",
          500: "#C1AA7F",
          600: "#a89265",
          700: "#8b7651",
          800: "#6f5d42",
          900: "#584a35",
        },
        charcoal: "#393732",
        "deep-navy": "#242828",
        "ivory-highlight": "#FFFDF6",
        "soft-taupe": {
          DEFAULT: "#B8A78C",
          50: "#f9f7f4",
          100: "#f3efe9",
          200: "#e7dfd2",
          300: "#d6c9b8",
          400: "#c5b39e",
          500: "#B8A78C",
          600: "#a08972",
          700: "#816d5b",
          800: "#66564a",
          900: "#51463b",
        },
        bronze: "#8b6f47",
        amber: "#d4af37",
      },
    },
  },
};

export default config;
