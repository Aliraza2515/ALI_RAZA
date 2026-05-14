'use client';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { muiTheme } from '@/lib/theme';
import { useLenis } from '@/hooks/useLenis';
import type { ReactNode } from 'react';

function LenisRunner() {
  useLenis();
  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ key: 'mui', enableCssLayer: true }}>
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        <LenisRunner />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
