/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2545',
          50: '#EEF2F7',
          100: '#D4DFEC',
          200: '#A9BFDA',
          300: '#7D9FC7',
          400: '#527FB5',
          500: '#2E5E96',
          600: '#1D4371',
          700: '#123158',
          800: '#0B2545',
          900: '#07182E',
          950: '#040E1C',
        },
        coral: {
          DEFAULT: '#F26430',
          50: '#FEF1EB',
          100: '#FCDFD2',
          200: '#F9BFA6',
          300: '#F69A72',
          400: '#F47C4A',
          500: '#F26430',
          600: '#D94B1A',
          700: '#B13A13',
          800: '#8C2F12',
          900: '#6D2611',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(11, 37, 69, 0.14)',
        card: '0 2px 12px -2px rgba(11, 37, 69, 0.08)',
        lift: '0 14px 36px -14px rgba(11, 37, 69, 0.22)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.35s ease-out both',
        'fade-in': 'fadeIn 0.25s ease-out both',
        'scale-in': 'scaleIn 0.25s ease-out both',
      },
    },
  },
  plugins: [],
};
