'use client';

import { createTheme, alpha } from '@mui/material/styles';

const accent = '#7c5cff';
const accentCyan = '#22d3ee';

export const muiTheme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'dark',
    primary: { main: accent, light: '#a78bfa', dark: '#5b3df0' },
    secondary: { main: accentCyan },
    background: {
      default: '#06070b',
      paper: '#0c0e14',
    },
    text: {
      primary: '#e6e7ee',
      secondary: '#9aa0b4',
    },
    divider: alpha('#ffffff', 0.08),
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: 'var(--font-inter), system-ui, sans-serif',
    h1: { fontFamily: 'var(--font-space-grotesk)', fontWeight: 700, letterSpacing: '-0.04em' },
    h2: { fontFamily: 'var(--font-space-grotesk)', fontWeight: 700, letterSpacing: '-0.03em' },
    h3: { fontFamily: 'var(--font-space-grotesk)', fontWeight: 600, letterSpacing: '-0.02em' },
    h4: { fontFamily: 'var(--font-space-grotesk)', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: '0.01em' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: '1.4rem',
          paddingBlock: '0.7rem',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});
