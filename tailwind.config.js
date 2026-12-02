/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        fadi: {
          lavender: '#DCCBFF',
          lilac: '#B69AE8',
          rose: '#F7DDEB',
          white: '#FFFCFF',
          plum: '#342344',
          plumLight: '#4C3563',
          gold: '#D4AF6A',
          goldLight: '#EDD8AA',
          goldDark: '#A67C37',
          cream: '#FDF8F4',
          oldRose: '#C9899B',
          sage: '#9DB8A0',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        enchanted: '0 20px 50px -15px rgba(52, 35, 68, 0.14), 0 0 0 1px rgba(212, 175, 106, 0.22)',
        jewel: '0 10px 30px -8px rgba(182, 154, 232, 0.35), inset 0 1px 0 rgba(255, 252, 255, 0.7)',
        goldGlow: '0 8px 25px -5px rgba(212, 175, 106, 0.35)',
      },
      animation: {
        floatSlow: 'floatSlow 6s ease-in-out infinite',
        shimmer: 'shimmer 3.2s ease-in-out infinite',
        twinkle: 'twinkle 4s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.65' },
          '50%': { opacity: '1' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.92)' },
          '50%': { opacity: '1', transform: 'scale(1.12)' },
        },
      },
    },
  },
  plugins: [],
};
