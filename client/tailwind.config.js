/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg:          'rgb(var(--color-bg) / <alpha-value>)',
        surface:     'rgb(var(--color-surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--color-surface-2) / <alpha-value>)',
        foreground:  'rgb(var(--color-foreground) / <alpha-value>)',
        purple: { 300:'#d8b4fe', 400:'#c084fc', 500:'#a855f7', 600:'#9333ea' },
        blue:   { 400:'#60a5fa', 500:'#3b82f6' },
        pink:   { 400:'#f472b6', 500:'#ec4899' },
      },
      fontFamily: { sans: ['Inter','system-ui','sans-serif'] },
      boxShadow: {
        neon:      '0 0 20px rgba(168,85,247,0.4)',
        'neon-sm': '0 0 12px rgba(168,85,247,0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        shimmer:      'shimmer 2s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
