import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#f97316",
        secondary: "#fdba74",
        accent: "#ffffff",
        background: "#f4f4f5",
        foreground: "#27272a",
      },
    },
  },
  plugins: [],
};

export default config;
