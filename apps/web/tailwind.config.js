/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'olive-green': {
          50: '#F2F4EF',
          100: '#E5E8DF',
          200: '#CBD1BF',
          300: '#B1BA9F',
          400: '#97A37F',
          500: '#6B7E47',
          600: '#566539',
          700: '#404C2B',
          800: '#2B331D',
          900: '#151A0F',
        },
        'golden-yellow': {
          50: '#FFFBF0',
          100: '#FFF7E1',
          200: '#FFEFC3',
          300: '#FFE7A5',
          400: '#FFDF87',
          500: '#F4C430',
          600: '#C39D26',
          700: '#92761C',
          800: '#614F12',
          900: '#302808',
        },
        'dark-gray': {
          DEFAULT: '#2C2C2C',
          50: '#F5F5F5',
          100: '#E5E5E5',
          200: '#CCCCCC',
          300: '#999999',
          400: '#666666',
          500: '#2C2C2C',
          600: '#242424',
          700: '#1C1C1C',
          800: '#141414',
          900: '#0A0A0A',
        },
        'primary': '#6B7E47',
        'secondary': '#F4C430',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

