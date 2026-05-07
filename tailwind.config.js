/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          100: '#fffbee',
          200: '#fffb9c',
          300: '#ffef42',
          400: '#ff9924',
          500: '#ff0f62',
          600: '#e60050', /* slightly darker shade for hovers */
        }
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        }
      },
      animation: {
        'fade-in': 'fade-in 1s ease-out',
        blob: "blob 15s infinite",
      }
    },
  },
  plugins: [],
}

