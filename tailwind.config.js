// FILE: tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A96E',
          dark: '#E8C98A',
        },
        sand: {
          DEFAULT: '#F9F5EF',
          dark: '#12100E',
        },
        bark: {
          DEFAULT: '#8B5E3C',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#1E1A17',
        },
        ink: {
          DEFAULT: '#1C1A17',
          dark: '#F0EBE3',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      keyframes: {
        floatY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(1.4)', opacity: '0' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-2%, -3%)' },
          '30%': { transform: 'translate(3%, 1%)' },
          '50%': { transform: 'translate(-1%, 4%)' },
          '70%': { transform: 'translate(2%, -2%)' },
          '90%': { transform: 'translate(-3%, 2%)' },
        },
      },
      animation: {
        'float-slow': 'floatY 6s ease-in-out infinite',
        'float-mid': 'floatY 4s ease-in-out infinite',
        'float-fast': 'floatY 3s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
        grain: 'grain 8s steps(2, end) infinite',
        spin: 'spin 4s linear infinite',
      },
    },
  },
  plugins: [],
};
