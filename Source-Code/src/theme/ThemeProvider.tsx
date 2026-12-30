import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';

import { buildTheme, type ResolvedScheme, type Theme, type ThemeMode } from './tokens';

interface ThemeContextValue {
  theme: Theme;
  mode: ThemeMode;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  mode: ThemeMode;
  children: React.ReactNode;
}

export function ThemeProvider({ mode, children }: ThemeProviderProps) {
  const systemScheme = useColorScheme();
  const resolved: ResolvedScheme = useMemo(() => {
    if (mode === 'light' || mode === 'dark') {
      return mode;
    }
    return systemScheme === 'dark' ? 'dark' : 'light';
  }, [mode, systemScheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: buildTheme(resolved),
      mode,
    }),
    [resolved, mode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside a ThemeProvider.');
  }
  return context;
}
