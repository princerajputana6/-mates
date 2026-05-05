/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        deva: ['"Tiro Devanagari Hindi"', '"Noto Serif Devanagari"', 'serif'],
      },
      colors: {
        sand: '#f5efe6',
        ink: '#0b0f14',
        ember: '#ff7a18',
        sky: '#7cc5ff',
        moss: '#3b6a4a',
      },
      keyframes: {
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        wheel: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        roadDash: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '-400px 0' },
        },
      },
      animation: {
        'spin-slow': 'spinSlow 8s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        wheel: 'wheel 0.6s linear infinite',
        roadDash: 'roadDash 1.2s linear infinite',
      },
    },
  },
  plugins: [],
};
