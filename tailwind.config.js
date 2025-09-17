/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 25%, 12%)',
        surface: 'hsl(220, 25%, 18%)',
        primary: 'hsl(200, 90%, 45%)',
        accent: 'hsl(30, 100%, 55%)',
        success: 'hsl(140, 60%, 50%)',
        warning: 'hsl(30, 70%, 50%)',
        error: 'hsl(0, 70%, 50%)',
        textPrimary: 'hsl(0, 0%, 95%)',
        textSecondary: 'hsl(0, 0%, 75%)',
      },
      boxShadow: {
        card: '0 4px 16px hsla(0, 0%, 0%, 0.1)',
        modal: '0 12px 34px hsla(0, 0%, 0%, 0.2)',
        glow: '0 0 20px hsla(200, 90%, 45%, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}