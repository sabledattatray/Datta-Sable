'use client';

import * as React from 'react';
import { readLocalStorage, writeLocalStorage } from '@/lib/browser-storage';

// Dark mode is temporarily disabled site-wide. Keep the implementation available
// so the feature can be re-enabled by changing this flag later.
export const DARK_THEME_ENABLED = false;

type Theme = 'dark' | 'light';
interface ThemeContextType { theme: Theme; setTheme: (theme: Theme) => void; }
const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined);
const validTheme = (value: unknown): Theme => DARK_THEME_ENABLED && value === 'dark' ? 'dark' : 'light';
function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('light', theme === 'light');
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<Theme>('light');
  React.useEffect(() => {
    if (!DARK_THEME_ENABLED) {
      writeLocalStorage('theme', 'light');
      setThemeState('light');
      applyTheme('light');
      return;
    }
    const initial = validTheme(readLocalStorage('theme'));
    setThemeState(initial);
    applyTheme(initial);
    const sync = (event: StorageEvent) => {
      if (event.key !== 'theme' && event.key !== null) return;
      const next = validTheme(readLocalStorage('theme'));
      setThemeState(next);
      applyTheme(next);
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  const setTheme = React.useCallback((value: Theme) => {
    const next = DARK_THEME_ENABLED ? validTheme(value) : 'light';
    setThemeState(next);
    writeLocalStorage('theme', next);
    applyTheme(next);
  }, []);
  const value = React.useMemo(() => ({ theme, setTheme }), [theme, setTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
export function useTheme() {
  const context = React.useContext(ThemeContext);
  return context ?? { theme: 'light' as Theme, setTheme: () => console.warn('ThemeProvider not found') };
}
