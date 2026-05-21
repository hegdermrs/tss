import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0E1A',
        navy: {
          900: '#0F1B2D',
          800: '#122238',
          700: '#162846',
          600: '#1A3253',
          500: '#1E3A5F',
          400: '#2A4F7A',
        },
        gold: {
          900: '#5C4A2A',
          800: '#735C36',
          700: '#8B7244',
          600: '#A88B55',
          500: '#C9A96E',
          400: '#D8BD86',
          300: '#E8D5A8',
          200: '#F2E4C2',
        },
        bone: '#F4EFE6',
        slate: {
          400: '#8B95A7',
          300: '#A8B0BF',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        widest2: '0.28em',
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(201,169,110,0.18), 0 20px 60px -20px rgba(201,169,110,0.25)',
        'gold-sm': '0 0 0 1px rgba(201,169,110,0.14), 0 8px 30px -10px rgba(201,169,110,0.2)',
        card: '0 0 0 1px rgba(255,255,255,0.04), 0 30px 60px -30px rgba(0,0,0,0.7)',
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(135deg, #E8D5A8 0%, #C9A96E 45%, #8B7244 100%)',
        'gold-line':
          'linear-gradient(90deg, transparent, rgba(201,169,110,0.6) 50%, transparent)',
        'navy-radial':
          'radial-gradient(ellipse at top, #162846 0%, #0A0E1A 60%, #0A0E1A 100%)',
      },
      keyframes: {
        'gold-sweep': {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '40%': { opacity: '0.7' },
          '100%': { transform: 'translateX(100%)', opacity: '0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.9' },
        },
      },
      animation: {
        'gold-sweep': 'gold-sweep 2.4s ease-out 0.4s both',
        'fade-up': 'fade-up 0.8s ease-out both',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
