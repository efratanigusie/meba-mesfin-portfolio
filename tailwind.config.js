/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,ts,jsx,tsx}','./components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'neon-purple-1': '#0f0520',
        'neon-purple-2': '#190636',
        'brand-purple': '#6b21a8',
        'accent-purple': '#8b5cf6'
      },
      boxShadow: {
        'neon-lg': '0 25px 50px -12px rgba(139,92,246,0.25)',
        'glow': '0 8px 30px rgba(139,92,246,0.18)'
      }
    },
  },
  plugins: [],
}
