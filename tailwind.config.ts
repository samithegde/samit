/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        slab: ['"Roboto Slab"', 'serif'],
        wing: ['Wingdings', 'serif'],
      },
      colors: {
        tan: {
          light: '#F5ECD9',
          mid:   '#E8D5B0',
          DEFAULT: '#C9A97A',
          dark:  '#8B6B3D',
        },
        ink: '#1a1714',
        muted: '#7a6f63',
        border: '#e8ddd0',
      },
    },
  },
  plugins: [],
}
