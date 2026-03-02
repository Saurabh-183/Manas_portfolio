import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'DM Sans'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        gold: "#B8975A",
        "gold-light": "#D4B483",
        "gold-dim": "#8A6E3E",
        ink: "#0E0C0A",
        paper: "#F7F3EE",
        "paper-dark": "#EDE6DA",
        "stone": "#6B6560",
        "stone-light": "#9B948E",
      },
    },
  },
  plugins: [],
};
export default config;
