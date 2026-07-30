/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
      colors: {
        quest: {
          bg: '#090d16',
          card: '#121827',
          border: '#1f293d',
          gold: '#f59e0b',
          goldGlow: '#fbbf24',
          emerald: '#10b981',
          emeraldGlow: '#34d399',
          cyan: '#06b6d4',
          cyanGlow: '#38bdf8',
          rose: '#f43f5e',
        }
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(245, 158, 11, 0.35)',
        'emerald-glow': '0 0 20px rgba(16, 185, 129, 0.35)',
        'cyan-glow': '0 0 25px rgba(6, 182, 212, 0.45)',
        'rose-glow': '0 0 20px rgba(244, 63, 94, 0.35)',
        'cyber-card': '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
        'shield-pulse': 'shieldPulse 2s infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shieldPulse: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(6, 182, 212, 0.4)', transform: 'scale(1)' },
          '50%': { boxShadow: '0 0 30px rgba(56, 189, 248, 0.8)', transform: 'scale(1.02)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
