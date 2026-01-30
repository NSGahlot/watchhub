/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        hub: {
          bg: '#0f0f1e',
          primary: '#6366f1',
          panel: '#15152b',
          text: '#e4e7ff'
        }
      }
    }
  },
  plugins: []
}
