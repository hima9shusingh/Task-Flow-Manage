/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Syne', 'sans-serif'],
      },
      colors: {
        dark: {
          bg: '#0a0a0f',
          surface: '#12121a',
          surface2: '#1a1a28',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        primary: {
          DEFAULT: '#6c63ff',
          glow: 'rgba(108, 99, 255, 0.3)',
        },
        accent: {
          success: '#00d4aa',
          warning: '#ffd166',
          danger: '#ff6b6b',
        },
        text: {
          primary: '#f0f0ff',
          secondary: '#8888aa',
        }
      },
      backgroundImage: {
        'gradient-1': 'linear-gradient(135deg, #6c63ff, #a78bfa)',
        'gradient-2': 'linear-gradient(135deg, #00d4aa, #0ea5e9)',
      },
      boxShadow: {
        'glow-primary': '0 0 20px rgba(108, 99, 255, 0.3)',
        'glow-success': '0 0 20px rgba(0, 212, 170, 0.3)',
        'glow-danger': '0 0 20px rgba(255, 107, 107, 0.3)',
        'glow-left': '-3px 0 12px rgba(108, 99, 255, 0.5)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'gradientShift': 'gradientShift 8s ease infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-20px) rotate(120deg)' },
          '66%': { transform: 'translateY(10px) rotate(240deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: .5, transform: 'scale(1.2)' },
        }
      }
    },
  },
  plugins: [],
}
