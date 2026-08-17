/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0A0A0A',
          card: '#141414',
          surface: '#1E1E1E',
          border: '#2E2E2E',
          red: '#DC2626',
          burgundy: '#881337',
          crimson: '#BE123C',
          rose: '#E11D48',
          gold: '#F59E0B',
          amber: '#D97706',
          cream: '#FAF6F0',
          ivory: '#FFFDF9',
          muted: '#A1A1AA',
        }
      },
      fontFamily: {
        display: ['"Outfit"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        serifDisplay: ['"Playfair Display"', 'serif'],
      },
      boxShadow: {
        'glow-red': '0 0 25px -5px rgba(225, 29, 72, 0.4)',
        'glow-gold': '0 0 25px -5px rgba(245, 158, 11, 0.3)',
        'card-dark': '0 10px 30px -10px rgba(0, 0, 0, 0.8)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to bottom, rgba(10, 10, 10, 0.65), rgba(10, 10, 10, 0.95))',
      },
      keyframes: {
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      },
      animation: {
        'pulse-subtle': 'pulse-subtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
