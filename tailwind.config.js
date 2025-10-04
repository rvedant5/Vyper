/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'retro-green': '#0f0',
        'retro-dark': '#001a00',
        'retro-border': '#00ff00',
      }
    },
  },
  plugins: [],
}
