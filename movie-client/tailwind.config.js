import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0b0c0d',
          900: '#111315',
          850: '#171a1d',
          800: '#1d2125',
          700: '#2b3035',
        },
        cinema: {
          500: '#c9913f',
          400: '#d7aa68',
          300: '#e2c18b',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
      },
      boxShadow: {
        soft: '0 18px 50px rgb(0 0 0 / 0.25)',
      },
    },
  },
  daisyui: {
    themes: [
      {
        moviearchive: {
          primary: '#c9913f',
          secondary: '#262b30',
          accent: '#d7aa68',
          neutral: '#171a1d',
          'base-100': '#0b0c0d',
          'base-200': '#111315',
          'base-300': '#1d2125',
          'base-content': '#f4f1eb',
          info: '#7aa2c7',
          success: '#7da971',
          warning: '#d7aa68',
          error: '#d67567',
        },
      },
    ],
    darkTheme: 'moviearchive',
  },
  plugins: [daisyui],
};
