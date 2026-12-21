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
          DEFAULT: "#0B0F1E",
          soft: "#12162A",
          line: "#232945",
        },
        paper: {
          DEFAULT: "#F6F4EF",
          dim: "#EDEAE1",
        },
        violet: {
          DEFAULT: "#6C5CE7",
          soft: "#9C90F0",
          dark: "#4A3DB8",
        },
        teal: {
          DEFAULT: "#00C2A8",
          soft: "#5FE0CC",
          dark: "#048C79",
        },
        slate: {
          copy: "#4B4F5C",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "circuit-gradient": "linear-gradient(90deg, #6C5CE7 0%, #00C2A8 100%)",
      },
      maxWidth: {
        content: "1240px",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        dash: {
          to: { strokeDashoffset: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        blink: "blink 1s step-start infinite",
        dash: "dash 1.8s ease-out forwards",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
