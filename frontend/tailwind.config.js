/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'category-general': '#6366f1',
        'category-work': '#10b981',
        'category-personal': '#f59e0b',
        'category-urgent': '#ef4444',
      }
    },
  },
  plugins: [],
}

