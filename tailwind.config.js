/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#0a0a12',
          card: 'rgba(16, 16, 28, 0.7)',
          cyan: '#00f0ff',
          neon: '#ff007f',
          border: 'rgba(0, 240, 255, 0.2)'
        }
      },
      boxShadow: {
        'neon-cyan': '0 0 15px rgba(0, 240, 255, 0.4)',
        'neon-magenta': '0 0 15px rgba(ff, 0, 7f, 0.4)',
      }
    },
  },
  plugins: [],
}
