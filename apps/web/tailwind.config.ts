import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        saddle: "#5C4033",
        leather: "#8B6914",
        sand: "#C4A574",
        cream: "#F5F0E6",
        linen: "#FAF7F2",
        pasture: "#4A7C59",
        sage: "#7A9E7E",
        mint: "#B8D4B8",
        charcoal: "#2C2C2C",
        stone: "#6B6B6B",
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
