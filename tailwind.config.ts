import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        muted: 'var(--muted)',
        'muted-foreground': 'var(--muted-foreground)',
        border: 'var(--border)',
        card: 'var(--card)',
        accent: 'var(--accent)',
        // Real Betis Balompié 2026/27 kits, mapped onto the colour families the components use:
        // third kit (royal blue, black, neon green), home kit (green & white), away kit (dark green & black).
        betis: {
          royal: { 50: '#eef2ff', 100: '#dde5ff', 200: '#bccbff', 300: '#8fa8ff', 400: '#5c7cf5', 500: '#3558e8', 600: '#1f43d1', 700: '#1835aa', 800: '#172d85', 900: '#16286a', 950: '#0e1840' },
          green: { 50: '#e6f7ee', 100: '#c2ecd6', 200: '#8fdcb5', 300: '#52c78c', 400: '#1fb46b', 500: '#00a356', 600: '#00954c', 700: '#007a3e', 800: '#006133', 900: '#004d29', 950: '#002b17' },
          away: { 50: '#e8f2ee', 100: '#c9e0d6', 200: '#9cc4b2', 300: '#6aa68b', 400: '#3f8a6a', 500: '#1f6e50', 600: '#155c42', 700: '#0f4b36', 800: '#0b3b2c', 900: '#082d22', 950: '#041a13' },
          neon: { 50: '#f6ffe5', 100: '#eaffc2', 200: '#d5ff8a', 300: '#bfff4d', 400: '#a8f51f', 500: '#8fdb0b', 600: '#558c00', 700: '#446f02', 800: '#43690d', 900: '#395810', 950: '#1c3102' },
        },
        blue: { 50: '#eef2ff', 100: '#dde5ff', 200: '#bccbff', 300: '#8fa8ff', 400: '#5c7cf5', 500: '#3558e8', 600: '#1f43d1', 700: '#1835aa', 800: '#172d85', 900: '#16286a', 950: '#0e1840' },
        sky: { 50: '#eef2ff', 100: '#dde5ff', 200: '#bccbff', 300: '#8fa8ff', 400: '#5c7cf5', 500: '#3558e8', 600: '#1f43d1', 700: '#1835aa', 800: '#172d85', 900: '#16286a', 950: '#0e1840' },
        cyan: { 50: '#eef2ff', 100: '#dde5ff', 200: '#bccbff', 300: '#8fa8ff', 400: '#5c7cf5', 500: '#3558e8', 600: '#1f43d1', 700: '#1835aa', 800: '#172d85', 900: '#16286a', 950: '#0e1840' },
        indigo: { 50: '#eef2ff', 100: '#dde5ff', 200: '#bccbff', 300: '#8fa8ff', 400: '#5c7cf5', 500: '#3558e8', 600: '#1f43d1', 700: '#1835aa', 800: '#172d85', 900: '#16286a', 950: '#0e1840' },
        purple: { 50: '#e6f7ee', 100: '#c2ecd6', 200: '#8fdcb5', 300: '#52c78c', 400: '#1fb46b', 500: '#00a356', 600: '#00954c', 700: '#007a3e', 800: '#006133', 900: '#004d29', 950: '#002b17' },
        violet: { 50: '#e6f7ee', 100: '#c2ecd6', 200: '#8fdcb5', 300: '#52c78c', 400: '#1fb46b', 500: '#00a356', 600: '#00954c', 700: '#007a3e', 800: '#006133', 900: '#004d29', 950: '#002b17' },
        emerald: { 50: '#e8f2ee', 100: '#c9e0d6', 200: '#9cc4b2', 300: '#6aa68b', 400: '#3f8a6a', 500: '#1f6e50', 600: '#155c42', 700: '#0f4b36', 800: '#0b3b2c', 900: '#082d22', 950: '#041a13' },
        teal: { 50: '#e8f2ee', 100: '#c9e0d6', 200: '#9cc4b2', 300: '#6aa68b', 400: '#3f8a6a', 500: '#1f6e50', 600: '#155c42', 700: '#0f4b36', 800: '#0b3b2c', 900: '#082d22', 950: '#041a13' },
        pink: { 50: '#f6ffe5', 100: '#eaffc2', 200: '#d5ff8a', 300: '#bfff4d', 400: '#a8f51f', 500: '#8fdb0b', 600: '#558c00', 700: '#446f02', 800: '#43690d', 900: '#395810', 950: '#1c3102' },
        orange: { 50: '#f6ffe5', 100: '#eaffc2', 200: '#d5ff8a', 300: '#bfff4d', 400: '#a8f51f', 500: '#8fdb0b', 600: '#558c00', 700: '#446f02', 800: '#43690d', 900: '#395810', 950: '#1c3102' },
        rose: { 50: '#f6ffe5', 100: '#eaffc2', 200: '#d5ff8a', 300: '#bfff4d', 400: '#a8f51f', 500: '#8fdb0b', 600: '#558c00', 700: '#446f02', 800: '#43690d', 900: '#395810', 950: '#1c3102' },
      },
      transitionDuration: {
        'theme': '500ms',
      },
      transitionTimingFunction: {
        'theme': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};
export default config;

