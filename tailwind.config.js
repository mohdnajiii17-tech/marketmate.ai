/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        linen: '#F6F1EA',
        parchment: '#EDE4D7',
        ivory: '#FAF7F2',
        hairline: '#D8CBB8',
        crimson: '#B8332A',
        'crimson-dark': '#96261E',
        clay: '#8C4A32',
        ochre: '#C68B59',
        espresso: '#1F1A17',
        umber: '#5C5047',
        'umber-light': '#7A6E63',
        sage: '#6B7C6A',
        'sage-soft': '#E8EFE7',
        'crimson-soft': '#F7ECEA',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 2px rgba(31,26,23,0.04)',
        'card-hover': '0 8px 24px rgba(31,26,23,0.06)',
      },
      letterSpacing: {
        'editorial': '0.01em',
      }
    },
  },
  plugins: [],
}
