import type { Config } from "tailwindcss";

// Travilo brand: "Lagoon & Saffron".
// lagoon = Indian Ocean teal (primary), saffron = spice-market gold (actions),
// coral = sunset (highlights, deals), sand = warm page ground, ink = text.
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lagoon: {
          50: "#F0F8F9",
          100: "#DDF0F2",
          200: "#B6DFE4",
          300: "#7EC3CD",
          400: "#45A5B3",
          500: "#1E8494",
          600: "#13697A",
          700: "#0A4D5C",
          800: "#083C48",
          900: "#062E37",
          950: "#041F26",
        },
        saffron: {
          50: "#FFF7EB",
          100: "#FDEACC",
          200: "#FAD399",
          300: "#F7BC66",
          400: "#F4A340",
          500: "#E88B1F",
          600: "#C46F12",
          700: "#9C5610",
          800: "#7A4312",
        },
        coral: {
          50: "#FDF0EC",
          100: "#FADBD2",
          400: "#EE8466",
          500: "#E8674A",
          600: "#CC4F33",
          700: "#A63D27",
        },
        sand: {
          50: "#FFFCF7",
          100: "#FFF8EE",
          200: "#F6ECDC",
          300: "#EBDCC4",
        },
        ink: {
          DEFAULT: "#142A30",
          soft: "#4A5F64",
          faint: "#7B8C90",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-body)", "system-ui", "sans-serif"],
        sinhala: ["var(--font-sinhala)", "Iskoola Pota", "sans-serif"],
        tamil: ["var(--font-tamil)", "Latha", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(6, 46, 55, 0.06), 0 8px 24px -12px rgba(6, 46, 55, 0.18)",
        lift: "0 2px 4px rgba(6, 46, 55, 0.06), 0 20px 40px -16px rgba(6, 46, 55, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
