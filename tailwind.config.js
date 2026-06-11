/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#062F21', // Deep Emerald
          light: '#0B4230',
          dark: '#031D14',
        },
        accent: {
          DEFAULT: '#D4AF37', // Champagne Gold
          light: '#E5C158',
          dark: '#B5952D',
        },
        neutral: {
          dark: '#121212',
          light: '#F9F6F0',
          card: '#1C1C1E',
          border: '#2C2C2E',
        },
      },
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 12px 40px -12px rgba(0, 0, 0, 0.5)',
        premiumHover: '0 20px 48px -10px rgba(212, 175, 55, 0.15)',
        goldGlow: '0 0 15px rgba(212, 175, 55, 0.3)',
      },
      borderRadius: {
        premium: '16px',
      }
    },
  },
  plugins: [],
}
