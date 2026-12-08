/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        linkedin: {
          blue: '#0a66c2',
          hoverBlue: '#004182',
          lightBlue: '#e8f3fc',
          bg: '#f4f2ee',
          border: '#e0dfdc',
          textDark: '#191919',
          textSecondary: '#666666',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'system-ui', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', '"Fira Sans"', 'Ubuntu', 'Oxygen', 'Oxygen-Sans', 'Cantarell', '"Droid Sans"', '"Apple Color Emoji"', '"Segoe UI Emoji"', '"Segoe UI Symbol"', '"Lucida Grande"', 'Helvetica', 'Arial', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

