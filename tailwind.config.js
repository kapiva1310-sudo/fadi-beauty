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
          ink: '#1E1428',
          ivory: '#FBF7F2',
          sand: '#F1E9DF',
          mist: '#EEE7F6',
        },
      },
      fontFamily: {
        serif: ['"DM Sans"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.28em',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(30, 20, 40, 0.04), 0 12px 32px -12px rgba(30, 20, 40, 0.12)',
        lift: '0 2px 4px rgba(30, 20, 40, 0.04), 0 28px 60px -20px rgba(30, 20, 40, 0.22)',
        enchanted: '0 20px 50px -15px rgba(52, 35, 68, 0.14), 0 0 0 1px rgba(212, 175, 106, 0.22)',
        jewel: '0 10px 30px -8px rgba(182, 154, 232, 0.35), inset 0 1px 0 rgba(255, 252, 255, 0.7)',
        goldGlow: '0 8px 25px -5px rgba(212, 175, 106, 0.35)',
      },
      animation: {
        floatSlow: 'floatSlow 6s ease-in-out infinite',
        shimmer: 'shimmer 3.2s ease-in-out infinite',
        twinkle: 'twinkle 4s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
        fadeUp: 'fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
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
