import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1A73E8",
        accent: {
          DEFAULT: "#1EC8FF",
          soft: "#5FFBF1"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 30px rgba(30, 200, 255, 0.35)",
        soft: "0 30px 80px rgba(10, 30, 70, 0.15)"
      },
      borderRadius: {
        xl: "1.25rem",
        "2xl": "1.75rem"
      },
      backgroundImage: {
        "gradient-accent": "linear-gradient(135deg, #1A73E8 0%, #1EC8FF 50%, #12D8D8 100%)"
      }
    }
  },
  plugins: []
};

export default config;
