/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      spacing: {
        '80%': '80%', // p-80% - should work
      },
      colors:{
        "primary-color":"var(--primary-color)",
        "secondary-color":"var(--secondary-color)"
      },
      transitionProperty: {
        'height': 'height',
        'max-height': 'max-height',
        'spacing': 'margin, padding',
      },
      boxShadow: {
        custom: '0 0 2px 2px rgba(0,0,0,0.05)',
      },
    },
    screens:{
      'pico': '360px',
      // => @media (min-width: 360px) { ... }
      'nano': '460px',
      'micro': '560px',
    },
    keyframes: {
      shimmer: {
        '100%': {
          transform: 'translateX(100%)',
        },
      },
    },
  },
  plugins: [

    require('@tailwindcss/forms'),
    function ({ addVariant }) {
      addVariant('child', '& > *');
      addVariant('child-hover', '& > *:hover');
      addVariant('child-focus', '& > *:focus');
    }
  ],
}