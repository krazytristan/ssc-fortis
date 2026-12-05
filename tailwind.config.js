/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        maroon: "#800000",
        crimson: "#6B0F1A",
        yellow: "#FFD700",
        gold: "#E5B80B",
        darkblue: "#001F3F",
        navy: "#0A1628",
        ivory: "#FAF8F4",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
        admin: ["Inter", "Manrope", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 20px 50px -12px rgba(10, 22, 40, 0.14)",
        card: "0 8px 30px rgba(10, 22, 40, 0.08)",
      },
    },
  },
  plugins: [],
};
