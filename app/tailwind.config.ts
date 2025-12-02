import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "cream-base": "#F9F8F3",
        "warm-gold": {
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
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-gold":
          "linear-gradient(135deg, #c1aa7f 0%, #d4af37 50%, #8b6f47 100%)",
        "gradient-warm":
          "linear-gradient(135deg, #d4af37 0%, #c1aa7f 50%, #b8a78c 100%)",
        "gradient-dark":
          "linear-gradient(135deg, #8b6f47 0%, #393732 50%, #242828 100%)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "slide-in": "slideInRight 0.5s ease-out",
        "slide-in-left": "slideInLeft 0.5s ease-out",
        "fade-in": "fadeIn 0.6s ease-out",
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "scale-in": "scaleIn 0.4s ease-out",
        bounce: "bounce 1s infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        slideInRight: {
          from: { transform: "translateX(100px)", opacity: "0" },
          to: { transform: "translateX(0)", opacity: "1" },
        },
        slideInLeft: {
          from: { transform: "translateX(-100px)", opacity: "0" },
          to: { transform: "translateX(0)", opacity: "1" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        fadeInUp: {
          from: { transform: "translateY(20px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          from: { transform: "scale(0.9)", opacity: "0" },
          to: { transform: "scale(1)", opacity: "1" },
        },
      },
      boxShadow: {
        gold: "0 20px 25px -5px rgba(193, 170, 127, 0.3), 0 10px 10px -5px rgba(193, 170, 127, 0.2)",
        "gold-lg":
          "0 25px 50px -12px rgba(193, 170, 127, 0.4), 0 20px 20px -5px rgba(193, 170, 127, 0.3)",
        "gold-xl":
          "0 30px 60px -15px rgba(193, 170, 127, 0.5), 0 25px 25px -5px rgba(193, 170, 127, 0.4)",
      },
    },
  },
  plugins: [],
} satisfies Config;
