import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { useUIStore } from '../../store/uiStore';
import { getTheme, ThemeColors, lightTheme, darkTheme } from '../../constants/themeColors';
import { ThemeProvider as PaperThemeProvider, MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { AIAF_COLORS } from '../../constants';

const ThemeContext = createContext<ThemeColors>(lightTheme);

export function useAppTheme() {
  return useContext(ThemeContext);
}

export function ThemeContextProvider({ children }: { children: React.ReactNode }) {
  const colorScheme = useColorScheme();
  const { theme: themeSetting } = useUIStore();
  const isDark = themeSetting === 'system' ? colorScheme === 'dark' : themeSetting === 'dark';
  const theme = useMemo(() => getTheme(isDark), [isDark]);

  const paperTheme = isDark
    ? { ...MD3DarkTheme, colors: { ...MD3DarkTheme.colors, primary: AIAF_COLORS.primary[500] } }
    : { ...MD3LightTheme, colors: { ...MD3LightTheme.colors, primary: AIAF_COLORS.primary[500] } };

  return (
    <ThemeContext.Provider value={theme}>
      <PaperThemeProvider theme={paperTheme}>
        {children}
      </PaperThemeProvider>
    </ThemeContext.Provider>
  );
}
