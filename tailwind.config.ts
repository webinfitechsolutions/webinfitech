import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0F172A",
          soft: "#162038",
          muted: "#1E293B",
          line: "#2A3650",
        },
        paper: {
          DEFAULT: "#FFFFFF",
          dim: "#F3F6FA",
          card: "#FFFFFF",
        },
        brand: {
          teal: "#25A4A1",
          "teal-bright": "#28AAAA",
          "teal-dark": "#158481",
          "teal-deep": "#0F6664",
          "teal-soft": "#EAF7F7",
          indigo: "#7967D4",
          "indigo-bright": "#8B7CE0",
          "indigo-dark": "#5B49BA",
          "indigo-deep": "#47379E",
          "indigo-soft": "#F1EFFC",
        },
        /* Legacy aliases kept so any remaining class names map harmoniously */
        violet: {
          DEFAULT: "#7967D4",
          soft: "#A79CE8",
          dark: "#5B49BA",
        },
        teal: {
          DEFAULT: "#25A4A1",
          bright: "#28AAAA",
          soft: "#79DAD8",
          dark: "#158481",
        },
        slate: {
          copy: "#475569",
          subtle: "#64748B",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "brand-rule": "linear-gradient(90deg, #25A4A1 0%, #7967D4 100%)",
        "brand-gradient": "linear-gradient(125deg, #178D8A 0%, #456EA8 52%, #6351C7 100%)",
        "brand-soft": "linear-gradient(135deg, rgba(37,164,161,0.08) 0%, rgba(121,103,212,0.09) 100%)",
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 16px rgba(15, 23, 42, 0.04)",
        "card-hover": "0 12px 30px -10px rgba(37, 164, 161, 0.16), 0 8px 20px -12px rgba(121, 103, 212, 0.18)",
        "btn-brand": "0 8px 20px -6px rgba(37, 164, 161, 0.42)",
        float: "0 14px 36px -10px rgba(15, 23, 42, 0.24)",
      },
    },
  },
  plugins: [],
};

export default config;
