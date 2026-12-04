import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

const palettes = {
  light: { bg: '#F6F5F1', surface: '#FFFFFF', text: '#20231F', muted: '#777B75', accent: '#55745B', accentSoft: '#E7EFE6', border: '#E6E7E1', correct: '#2E7D55', wrong: '#B94C47', selected: '#E9EEE6' },
  dark: { bg: '#171A18', surface: '#222724', text: '#F1F3EF', muted: '#A0A8A0', accent: '#A5C5A5', accentSoft: '#2D3A30', border: '#343B36', correct: '#83C99C', wrong: '#F08D83', selected: '#334137' },
};
type ThemeMode = 'light' | 'dark';
type ThemeContextValue = { mode: ThemeMode; colors: typeof palettes.light; toggle: () => void };
const ThemeContext = createContext<ThemeContextValue | null>(null);

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>(system === 'dark' ? 'dark' : 'light');
  const value = useMemo(() => ({ mode, colors: palettes[mode], toggle: () => setMode((current) => current === 'light' ? 'dark' : 'light') }), [mode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useAppTheme must be used inside AppThemeProvider');
  return value;
}
