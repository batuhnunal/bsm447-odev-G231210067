import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const palettes = {
  light: { bg: '#F6F5F1', surface: '#FFFFFF', text: '#20231F', muted: '#777B75', accent: '#55745B', accentSoft: '#E7EFE6', border: '#E6E7E1', correct: '#2E7D55', wrong: '#B94C47', selected: '#E9EEE6', easy: '#DDF0E3', medium: '#F5EACB', hard: '#F6E1DE', easyText: '#427452', mediumText: '#806522', hardText: '#9B4741' },
  dark: { bg: '#171A18', surface: '#222724', text: '#F1F3EF', muted: '#A0A8A0', accent: '#A5C5A5', accentSoft: '#2D3A30', border: '#343B36', correct: '#83C99C', wrong: '#F08D83', selected: '#334137', easy: '#263B2D', medium: '#403821', hard: '#432C2A', easyText: '#A8D8B4', mediumText: '#E5CE85', hardText: '#F0A49D' },
};
type ThemeMode = 'light' | 'dark';
type ThemeContextValue = {
  mode: ThemeMode;
  colors: typeof palettes.light;
  ready: boolean;
  saving: boolean;
  saveError: boolean;
  setMode: (nextMode: ThemeMode) => Promise<void>;
};
const ThemeContext = createContext<ThemeContextValue | null>(null);
const THEME_STORAGE_KEY = '@k11-bilgi-yarismasi/theme-mode-v1';

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>(system === 'dark' ? 'dark' : 'light');
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((storedMode) => {
        if (!active) return;
        if (storedMode === 'light' || storedMode === 'dark') setMode(storedMode);
      })
      .catch(() => { if (active) setSaveError(true); })
      .finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);

  const persistMode = useCallback(async (nextMode: ThemeMode) => {
    const previousMode = mode;
    setSaving(true);
    setSaveError(false);
    setMode(nextMode);
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, nextMode);
    } catch {
      setMode(previousMode);
      setSaveError(true);
    } finally {
      setSaving(false);
    }
  }, [mode]);

  const value = useMemo(() => ({ mode, colors: palettes[mode], ready, saving, saveError, setMode: persistMode }), [mode, ready, saving, saveError, persistMode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useAppTheme must be used inside AppThemeProvider');
  return value;
}
