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
        navy: {
          DEFAULT: "#142B4A",
          dark: "#0E1F38",
          mid: "#1E3C66",
          soft: "#EEF3F9",
          border: "#D5DFED",
        },
        royal: {
          DEFAULT: "#315EFB",
          hover: "#244CE0",
          soft: "#EEF2FF",
          border: "#C7D2FE",
        },
        amber: {
          accent: "#FF9F43",
          hover: "#EE8B2B",
          soft: "#FFF4E8",
          border: "#FCD7AE",
        },
        canvas: "#F7F9FC",
        ink: {
          DEFAULT: "#182230",
          secondary: "#344054",
          muted: "#667085",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        heading: ["var(--font-plus-jakarta)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(20, 43, 74, 0.05), 0 1px 2px rgba(20, 43, 74, 0.03)",
        "card-hover": "0 10px 28px rgba(20, 43, 74, 0.09)",
        elevated: "0 18px 42px rgba(20, 43, 74, 0.12)",
      },
      borderRadius: {
        card: "16px",
      },
    },
  },
  plugins: [],
};

export default config;
