/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cinema: {
          bg: "#080808",
          surface: "#141414",
          elevated: "#1A1A1A",
          border: "#262626",
          red: "#E50914",
          "red-hover": "#F40612",
          "red-dim": "rgba(229, 9, 20, 0.16)",
          text: "#FFFFFF",
          muted: "#AAAAAA",
          dim: "#737373",
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Oswald"', "sans-serif"],
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      backgroundImage: {
        "red-glow":
          "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(229, 9, 20, 0.16), transparent 70%)",
        "card-vignette":
          "linear-gradient(180deg, rgba(8,8,8,0) 0%, rgba(8,8,8,0.65) 55%, rgba(8,8,8,0.98) 100%)",
      },
      boxShadow: {
        "cinema-red": "0 0 40px -10px rgba(229, 9, 20, 0.45)",
        "cinema-card": "0 24px 60px -15px rgba(0, 0, 0, 0.85)",
      },
    },
  },
  plugins: [],
};
