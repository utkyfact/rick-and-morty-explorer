/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1d1a3d",      // Kontur ve gece göğü
        sky: "#d3ecf6",      // Rick'in saçı, sayfa zemini
        coat: "#fbfdfd",     // Laboratuvar önlüğü, kart zemini
        portal: "#93d945",   // Portal yeşili
        morty: "#f6e75a",    // Morty'nin tişörtü
      },
      fontFamily: {
        sans: ["Figtree Variable", "system-ui", "sans-serif"],
        display: ["Lilita One", "Figtree Variable", "sans-serif"],
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: [
      {
        rickandmorty: {
          primary: "#93d945",
          secondary: "#f6e75a",
          accent: "#ef9fb0",
          neutral: "#1d1a3d",
          "base-100": "#d3ecf6",
          "base-content": "#1d1a3d",
          info: "#7cc7e0",
          success: "#3f9b2f",
          warning: "#f6e75a",
          error: "#d6453d",
        },
      }
    ],
  },
}