/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        limestone: '#F5F5F0',
        marble: '#E6D5B8',
        earth: '#DBCBBD',
      },
      fontFamily: {
        serif: ['var(--font-serif)', '"Cinzel"', 'serif'],
        playfair: ['"Playfair Display"', 'serif'],
        sans: ['var(--font-sans)', '"Manrope"', 'sans-serif'],
      },
      backgroundImage: {
        'vignette': 'radial-gradient(circle at center, rgba(10,10,10,0.2) 0%, rgba(10,10,10,0.95) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
