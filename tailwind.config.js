/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Van dentro de extend para no perder los colores por defecto de Tailwind
      colors: {
        'Fuchsia': '#e843c3',
        'Lime': '#9be13c',
        'Gray': '#bfbfbf',
        'White': '#f5f5f5',
        'Pink': '#fda4e3',
        'Black': '#202020',   // mismo negro que el fondo de logo.jpg
        'Surface': '#2b2b2b',
        'Line': '#474747',
        'Danger': '#f65a5a',
      },
      fontFamily: {
        sans: ['Rubik', 'system-ui', 'sans-serif'],
        display: ['"Rubik Wet Paint"', 'Rubik', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
