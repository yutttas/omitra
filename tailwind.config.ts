import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          red: '#D32F2F',
          'red-light': '#EF5350',
          'red-dark': '#B71C1C',
          white: '#FFFFFF',
          cream: '#FFF9F0',
          pearl: '#F5F5F5',
        },
        secondary: {
          gold: '#FFD700',
          'gold-light': '#FFE55C',
          'gold-dark': '#DAA520',
          green: '#2E7D32',
          'green-light': '#66BB6A',
          plum: '#E91E63',
        },
        omikuji: {
          daikichi: '#FFD700',
          chukichi: '#FF9800',
          kokichi: '#FFC107',
          kichi: '#8BC34A',
          suekichi: '#9E9E9E',
          kyo: '#757575',
        },
      },
      fontFamily: {
        sans: ['Noto Sans JP', 'Hiragino Sans', 'sans-serif'],
        display: ['Zen Maru Gothic', 'Rounded Mplus 1c', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 4px 12px rgba(255, 215, 0, 0.3), 0 2px 6px rgba(255, 215, 0, 0.2)',
        red: '0 4px 12px rgba(211, 47, 47, 0.2), 0 2px 6px rgba(211, 47, 47, 0.1)',
      },
    },
  },
  plugins: [],
};
export default config;
