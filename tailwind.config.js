/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pine: {
          DEFAULT: '#16261c',
          soft: '#1f3327',
        },
        ivory: '#f8f5ee',
        stone: '#eee8d9',
        brass: {
          DEFAULT: '#b9925a',
          light: '#d8b989',
        },
        moss: '#5c7a52',
        ink: {
          DEFAULT: '#20231e',
          soft: '#5b6157',
        },
        line: 'rgba(22,38,28,0.12)',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 20px 50px -25px rgba(22,38,28,0.35)',
      },
      borderRadius: {
        DEFAULT: '2px',
      },
      maxWidth: {
        wrap: '1180px',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        ping1: {
          '75%, 100%': { transform: 'scale(2)', opacity: '0' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s ease both',
        floatSlow: 'floatSlow 6s ease-in-out infinite',
        ping1: 'ping1 1.8s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
    },
  },
  plugins: [],
}
