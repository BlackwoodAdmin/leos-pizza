/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'pizza-red': '#C41E3A',
        'pizza-dark': '#1a1a1a',
        'pizza-gold': '#F5A623',
        'pizza-cream': '#FFF8F0'
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: []
};
