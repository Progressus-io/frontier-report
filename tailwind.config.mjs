/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'deep-space': '#091D46',
        'martian': '#D35400',
        'lunar': '#2C3E50',
        'stratosphere': '#E5E7EB',
        'electric': '#00D2FF',
        'absolute-black': '#000000',
      },
      fontFamily: {
        'heading': ['Montserrat', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};