import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#06070b',
          elevated: '#0c0e14',
          glass: 'rgba(255,255,255,0.04)',
        },
        accent: {
          DEFAULT: '#7c5cff',
          glow: '#a78bfa',
          cyan: '#22d3ee',
          pink: '#f472b6',
        },
        ink: {
          DEFAULT: '#e6e7ee',
          muted: '#9aa0b4',
          faint: '#5b6079',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(124,92,255,0.55)',
        'glow-cyan': '0 0 40px -10px rgba(34,211,238,0.45)',
        glass: '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      backgroundImage: {
        'grid-fade': 'radial-gradient(ellipse at center, transparent 0%, #06070b 75%)',
        'aurora': 'conic-gradient(from 180deg at 50% 50%, #7c5cff 0deg, #22d3ee 120deg, #f472b6 240deg, #7c5cff 360deg)',
      },
      keyframes: {
        'pulse-glow': {
          '0%,100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
