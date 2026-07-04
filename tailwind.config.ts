import type { Config } from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4fbf3',
          100: '#e0f6df',
          500: '#2e7d32',
          600: '#256a28',
          700: '#1f5522',
          900: '#163d18',
        },
      },
      boxShadow: {
        soft: '0 20px 45px -20px rgba(18, 53, 25, 0.35)',
      },
    },
  },
  plugins: [],
} satisfies Config;
