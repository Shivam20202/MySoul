/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#F9F3E9',
        'bg-alt': '#EDE0CE',
        'card': '#FCF9F1',
        'heading': '#3F2318',
        'secondary-text': '#4A3218',
        'body': '#424242',
        'accent': '#AA5605',
        'accent-dark': '#8D4503',
        'orange': '#D7691B',
        'border': '#E5D5C1',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'btn-gradient': 'linear-gradient(90deg, #8D4503, #D7691B)',
        'btn-gradient-hover': 'linear-gradient(90deg, #7a3a02, #c45e16)',
      },
      boxShadow: {
        'luxury': '0 8px 32px rgba(170, 86, 5, 0.15)',
        'luxury-lg': '0 20px 60px rgba(170, 86, 5, 0.2)',
        'card': '0 4px 24px rgba(63, 35, 24, 0.08)',
        'glass': '0 4px 30px rgba(63, 35, 24, 0.1)',
        'glow': '0 0 30px rgba(215, 105, 27, 0.4)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 2s infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'spin-slow': 'spin 30s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.4, transform: 'scale(0.8)' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
