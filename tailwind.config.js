/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2E4036',
          light: '#A3B5AB',
        },
        accent: {
          DEFAULT: '#CC5833',
          light: '#E8754F',
        },
        background: '#F2F0E9',
        dark: '#1A1A1A',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Outfit', 'sans-serif'],
        drama: ['"Cormorant Garamond"', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
