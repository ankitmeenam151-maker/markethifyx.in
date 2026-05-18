/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bgDark: "#020617",
        bgCard: "rgba(15, 23, 42, 0.6)",
        bgCardHover: "rgba(30, 41, 59, 0.8)",
        accentBlue: "#3b82f6",
        accentCyan: "#06b6d4",
        accentPurple: "#8b5cf6",
        borderLight: "rgba(255, 255, 255, 0.08)",
        textPrimary: "#f8fafc",
        textMuted: "#94a3b8",
        waColor: "#25D366"
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        heading: ["var(--font-heading)", "sans-serif"],
      },
    },
  },
  plugins: [],
}
