/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07111f",
        ocean: "#0f766e",
        sand: "#f4e7d3",
        coral: "#fb7185",
        glow: "#8b5cf6"
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px rgba(15, 23, 42, 0.18)"
      },
      backgroundImage: {
        aura: "radial-gradient(circle at top left, rgba(251,113,133,0.22), transparent 32%), radial-gradient(circle at top right, rgba(16,185,129,0.18), transparent 30%), linear-gradient(135deg, #07111f 0%, #0f172a 42%, #102a43 100%)"
      }
    }
  },
  plugins: []
};

