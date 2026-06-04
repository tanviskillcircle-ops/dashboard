/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sc: {
          blue: '#1A3C8F',
          'blue-dark': '#0F2460',
          'blue-mid': '#2550B8',
          'blue-light': '#3A6DD8',
          yellow: '#F5C518',
          'yellow-dark': '#E0B000',
          'yellow-light': '#FFD94D',
          'yellow-pale': '#FFF8DC',
        }
      },
      fontFamily: {
        display: ['Clash Display', 'Sora', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-in': 'slideIn 0.4s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
        slideIn: {
          '0%': { transform: 'translateX(-20px)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      },
      backgroundImage: {
        'hero-pattern': "radial-gradient(ellipse at 20% 50%, rgba(26,60,143,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(245,197,24,0.1) 0%, transparent 50%)",
      }
    },
  },
  plugins: [],
}
