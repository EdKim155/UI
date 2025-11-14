/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      colors: {
        'santa-red': '#e74c3c',
        'santa-gold': '#f39c12',
      },
      animation: {
        'shimmer': 'shimmer 1.5s infinite',
        'fadeInUp': 'fadeInUp 0.3s ease-out forwards',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeInUp: {
          from: {
            opacity: '0',
            transform: 'translateY(20px) scale(0.95)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0) scale(1)',
          },
        },
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: [
      {
        telegram_light: {
          "primary": "#3390ec",
          "secondary": "#8e8e93",
          "accent": "#34c759",
          "neutral": "#f4f4f5",
          "base-100": "#ffffff",
          "base-200": "#f4f4f5",
          "base-300": "#e5e5ea",
          "info": "#5eabe1",
          "success": "#34c759",
          "warning": "#ff9500",
          "error": "#ff3b30",
        },
        telegram_dark: {
          "primary": "#5eabe1",
          "secondary": "#8d969c",
          "accent": "#32d74b",
          "neutral": "#181818",
          "base-100": "#212121",
          "base-200": "#181818",
          "base-300": "#2c2c2c",
          "info": "#5eabe1",
          "success": "#32d74b",
          "warning": "#ffd60a",
          "error": "#ff453a",
        }
      }
    ],
    darkTheme: "telegram_dark",
    base: true,
    styled: true,
    utils: true,
  },
}
