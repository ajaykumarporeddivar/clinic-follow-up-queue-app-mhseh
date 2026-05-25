/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: '#208D8E', // A calming teal for primary actions
        accent: '#87D288', // A lighter green for highlights
        'soft-bg': '#F0FDF4', // Very light green for subtle backgrounds
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}