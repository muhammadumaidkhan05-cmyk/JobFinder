/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0B1220",
          900: "#111A2E",
          800: "#182541",
        },
        brand: {
          50: "#EFF6FF",
          100: "#DCEAFE",
          200: "#B9D5FE",
          300: "#8AB8FD",
          400: "#5A97F8",
          500: "#3574EE",
          600: "#2358D4",
          700: "#1D46A8",
          800: "#1C3B85",
          900: "#1A3269",
        },
        amber: {
          400: "#F5B942",
          500: "#F0A419",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.06), 0 8px 24px -12px rgba(15, 23, 42, 0.15)",
        cardHover: "0 4px 8px rgba(15, 23, 42, 0.08), 0 16px 32px -12px rgba(15, 23, 42, 0.22)",
      },
    },
  },
  plugins: [],
};
