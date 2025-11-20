/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "osto-primary": "#10b981", // emerald
        "osto-secondary": "#8b5cf6", // violet
        "osto-ink": "#f1f5f9", // light ink for text
      },
    },
  },
  plugins: [],
}
