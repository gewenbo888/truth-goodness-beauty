import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // cosmic indigo void
        void: {
          950: "#06050e",
          900: "#0a0816",
          800: "#100d22",
          700: "#181232",
          600: "#221a48",
          500: "#2f2460",
        },
        // TRUTH · 真 — sapphire / clarity / logic / science
        truth: {
          600: "#3f74e6",
          500: "#6a97ff",
          400: "#9cb8ff",
          300: "#c8d8ff",
        },
        // GOODNESS · 善 — gold / virtue / compassion / warmth
        good: {
          600: "#e3a52e",
          500: "#f5c451",
          400: "#ffd97a",
          300: "#ffe9b0",
        },
        // BEAUTY · 美 — rose / aesthetics / art / harmony
        beauty: {
          600: "#e8478f",
          500: "#ff6db0",
          400: "#ff9ccb",
          300: "#ffc4e0",
        },
        // TRANSCENDENCE — violet aura / consciousness / the sacred
        aura: {
          500: "#a982ff",
          400: "#c4a8ff",
          300: "#ddccff",
        },
        ink: {
          50: "#f7f4ff",
          100: "#ebe7fb",
          300: "#c9c2e4",
          500: "#8d86ab",
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "ui-serif", "Georgia", "serif"],
        serif: ['"Spectral"', "ui-serif", "Georgia", "serif"],
        mono: ['"Space Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Serif SC"', "serif"],
      },
      boxShadow: {
        relic: "inset 0 1px 0 rgba(220,210,255,0.08), 0 24px 64px -30px rgba(0,0,0,0.92)",
        glow: "0 0 46px -8px rgba(169,130,255,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
