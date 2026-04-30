/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './hooks/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        forest:    '#0f2317',
        parchment: '#f7f0dc',
        gold:      '#c9932d',
        'gold-light': '#e8c87a',
        ink:       '#1a2e22',
        burgundy:  '#7a3344',
        sage:      '#4a7c59',
        'cream-border': '#d8cab8',
        'parchment-dark': '#ede3c6',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body:    ['var(--font-cormorant)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
