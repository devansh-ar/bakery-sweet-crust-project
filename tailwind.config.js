/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f0f5f0',
          100: '#E8F0E9',
          200: '#C5D9C7',
          300: '#9BBF9E',
          400: '#7DAF81',
          500: '#6B8F71',
          600: '#4A6B4F',
          700: '#3A5340',
          800: '#2A3C2E',
          900: '#1A251D',
        },
        cream: {
          50: '#FFFDF9',
          100: '#FDF8F0',
          200: '#F5EDE0',
          300: '#EDE0CC',
          400: '#E0CEB0',
        },
        peach: {
          50: '#FFF5EB',
          100: '#FDE8D0',
          200: '#FBCFA0',
          300: '#F4A460',
          400: '#E8923E',
        },
        brown: {
          50: '#F5EDE8',
          100: '#D4BDA8',
          200: '#B09070',
          300: '#8B6914',
          400: '#5C3D2E',
          500: '#2D1810',
        },
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
