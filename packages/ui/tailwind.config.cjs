/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{ts,tsx}',
    '../../docs/*.md',
    '../../docs/.dumi/theme/**/*.{ts,tsx}',
    '../../docs/demos/**/*.tsx',
    '../../docs/components/**/*.md',
    '../../docs/guide/**/*.md',
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: '0.75rem',
        xl: '1rem',
      },
      colors: {
        brand: {
          50: '#fff2eb',
          100: '#ffe2d1',
          500: '#cf3d19',
          600: '#ab3215',
          700: '#902d15',
        },
      },
    },
  },
  plugins: [],
}
