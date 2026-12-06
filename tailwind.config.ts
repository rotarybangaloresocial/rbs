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
        rotary: {
          royal: "#17458F",
          "royal-dark": "#0F2F63",
          gold: "#F7A81B",
          "gold-light": "#FCD175",
          azure: "#0067C8",
          sky: "#0099D9",
          mist: "#F3F6FB",
          slate: "#1E293B",
          charcoal: "#334155",
        },
      },
      fontFamily: {
        sans: ["var(--font-open-sans)", "Arial", "sans-serif"],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
      boxShadow: {
        card: "0 4px 24px -4px rgba(23, 69, 143, 0.08)",
        elevated: "0 12px 36px -8px rgba(23, 69, 143, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
