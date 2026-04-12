/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        stanford: {
          cardinal: "#8C1515",
          black: "#141414",
          fog: "#E4E3E0"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
        serif: ["Libre Baskerville", "ui-serif", "Georgia", "serif"]
      }
    }
  },
  plugins: []
};
