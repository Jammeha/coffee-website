import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: "#f6eeed",
          100: "#eadad5",
          200: "#d5b9b1",
          300: "#b89086",
          400: "#9d6b5e",
          500: "#844b3c",
          600: "#6e3a2d",
          700: "#582e23",
          800: "#45251c",
          900: "#391e16",
          950: "#21110c",
        },
        cream: {
          50: "#fdf2f8",
          100: "#fbe8f3",
          200: "#f6d0e6",
          300: "#f1adcf",
          400: "#eb85b4",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, rgba(253,242,248,0.95) 0%, rgba(246,208,230,0.85) 50%, rgba(235,133,180,0.75) 100%)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
