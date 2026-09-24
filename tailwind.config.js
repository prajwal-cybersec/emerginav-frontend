/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'critical': '#EF4444',
        'warning': '#F97316',
        'cyber': '#38BDF8',
        'admin': '#A855F7',
      },
    },
  },
  plugins: [],
}