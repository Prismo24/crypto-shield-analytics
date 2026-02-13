export default {
  darkMode: 'class', // ¡Esto es vital!
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#0a0b0d",
          light: "#f8fafc", // Un blanco azulado premium
          accent: "#22d3ee",
        }
      }
    },
  },
}