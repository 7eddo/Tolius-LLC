import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A",
        surface: "#111111",
        accent: "#E05A1A",
        border: "#222222",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "Geist", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sharp: "2px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        accordion: {
          "0%": { maxHeight: "0", opacity: "0" },
          "100%": { maxHeight: "2000px", opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        accordion: "accordion 0.4s ease-out",
      },
    },
  },
  plugins: [],
};
export default config;
