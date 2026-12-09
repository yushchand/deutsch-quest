/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#090d18",
        panel: "#111827",
        panelLight: "#182234",
        questBlue: "#38bdf8",
        questPurple: "#a78bfa",
        questGold: "#fbbf24",
        questGreen: "#34d399",
        questRed: "#fb7185"
      },
      boxShadow: {
        glowBlue: "0 0 28px rgba(56, 189, 248, 0.17)",
        glowPurple: "0 0 28px rgba(167, 139, 250, 0.17)",
        glowGold: "0 0 28px rgba(251, 191, 36, 0.18)"
      }
    }
  },
  plugins: []
};