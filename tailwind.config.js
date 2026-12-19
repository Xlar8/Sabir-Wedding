/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F5EDDC',
        paper: '#EDE2C9',
        emerald: { DEFAULT: '#0F3D33', deep: '#0A2A23', soft: '#164D40' },
        gold: { DEFAULT: '#C4A265', deep: '#7A5C22', pale: '#E3D2A6' },
        ink: '#1F2A25',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
        arabic: ['Amiri', '"Noto Naskh Arabic"', 'serif'],
      },
      letterSpacing: { wider2: '0.22em', wider3: '0.34em' },
    },
  },
  plugins: [],
}
