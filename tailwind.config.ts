import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(35 18% 22%)",
        input: "hsl(35 18% 22%)",
        ring: "hsl(35 77% 66%)",
        background: "hsl(28 26% 7%)",
        foreground: "hsl(38 45% 92%)",
        primary: {
          DEFAULT: "hsl(12 79% 56%)",
          foreground: "hsl(38 45% 98%)"
        },
        secondary: {
          DEFAULT: "hsl(35 38% 18%)",
          foreground: "hsl(35 40% 92%)"
        },
        muted: {
          DEFAULT: "hsl(30 18% 14%)",
          foreground: "hsl(35 16% 70%)"
        },
        accent: {
          DEFAULT: "hsl(35 77% 66%)",
          foreground: "hsl(28 26% 9%)"
        },
        card: {
          DEFAULT: "hsl(28 24% 10%)",
          foreground: "hsl(35 40% 92%)"
        }
      },
      borderRadius: {
        lg: "1.25rem",
        md: "1rem",
        sm: "0.75rem"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(244, 159, 65, 0.16)"
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(244,159,65,0.22), transparent 40%), linear-gradient(180deg, rgba(15,12,10,0.2), rgba(15,12,10,0.96))"
      }
    }
  },
  plugins: []
};

export default config;
