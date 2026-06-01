
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-wine': '#67343c',
        'brand-ivory': '#f7f3ed',
        'brand-sand': '#d9ccb8',
        'brand-charcoal': '#2d2525',
        'brand-wine-light': '#efc5cc',
        'saurene-gold': '#67343c',
      },
    },
  },
  plugins: [],
}

