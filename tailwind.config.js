/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0F172A",
        slate: { DEFAULT: "#334155" },
        qualessa: "#2563EB",
        emerald: "#10B981",
        mist: "#F3F6FB",
        line: "#DCE4EF",
        muted: "#AABBD4",
        ice: "#DBEAFE",
        panel: "#16233A",
        "deep-line": "#334866",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 48px rgba(15, 23, 42, 0.08)",
      },
    },
  },
  plugins: [],
};
