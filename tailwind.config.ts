import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        chalk: '#F5F2EB',
        sheet: '#FFFFFF',
        stone: '#EAE5DB',
        'border-warm': '#DCD6CA',
        asphalt: '#121417',
        gunmetal: '#1B1F24',
        copper: '#D94E1F',
        'copper-hover': '#B93F16',
        'copper-deep': '#9A3210',
        'copper-soft': '#FDEEE8',
        'ink-main': '#16181D',
        'ink-muted': '#555B66',
        'open-green': '#157347',
      },
      fontFamily: {
        display: ['"Outfit Variable"', 'sans-serif'],
        sans: ['"Manrope Variable"', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
