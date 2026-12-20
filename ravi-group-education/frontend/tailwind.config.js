/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2545',
          dark: '#07182E',
          soft: '#1E3A5F',
          light: '#2A4D7C',
        },
        crimson: {
          DEFAULT: '#D62828',
          dark: '#B51F1F',
          light: '#EF4444',
        },
        slatebg: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(11, 37, 69, 0.08)',
        cardHover: '0 12px 30px -6px rgba(11, 37, 69, 0.14)',
      },
    },
  },
  plugins: [],
};
