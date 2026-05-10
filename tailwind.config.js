/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#F3C6C2',
        roseGold: '#D4A373',
        softCream: '#FAFAFA',
        charcoal: '#333333',
        burgundy: '#7A3E3E',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Montserrat', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 22px 60px rgba(122, 62, 62, 0.13)',
        glow: '0 18px 40px rgba(212, 163, 115, 0.2)',
      },
    },
  },
  plugins: [],
}
