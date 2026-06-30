/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        display: ["Plus Jakarta Sans", "Inter", "ui-sans-serif", "sans-serif"],
      },
      colors: {
        // Neon green brand palette
        brand: {
          50: "#ecfdf2",
          100: "#d2fbe1",
          200: "#a8f5c6",
          300: "#6ceba0",
          400: "#2bdc74",
          500: "#08c254",
          600: "#019a43",
          700: "#067938",
          800: "#0a5f30",
          900: "#0a4e2a",
          950: "#022c16",
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 24, 40, 0.04), 0 4px 16px rgba(16, 24, 40, 0.06)",
        "card-hover":
          "0 10px 30px rgba(8, 194, 84, 0.18), 0 2px 6px rgba(16, 24, 40, 0.08)",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.45s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
