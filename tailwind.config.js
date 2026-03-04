/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#4169E1',
        'blue-dark': '#1E3A8A',
        'pink-primary': '#EC4899',
        'orange-primary': '#FB923C',
        'yellow-accent': '#FDE047',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif']
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, #4169E1, #60A5FA)',
      }
    },
  },
  plugins: [],
}
