/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy': {
          900: '#0a1128',
          800: '#0f1d3a',
          700: '#152a4d',
          600: '#1c3a66',
        },
        'castaway-red': '#b91c1c',
        'castaway-blue': '#1e3a5f',
        'cream': '#f5f1e8',
        'stone': '#c4bdb0',
        'amber': '#d4a853',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        ui: ['"Raleway"', 'sans-serif'],
        body: ['"Raleway"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
