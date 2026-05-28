import { AIAF_COLORS } from './theme';

export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceVariant: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  border: string;
  primary: string;
  secondary: string;
  card: string;
  skeleton: string;
  error: string;
  success: string;
  overlay: string;
}

export const lightTheme: ThemeColors = {
  background: AIAF_COLORS.white,
  surface: AIAF_COLORS.neutral[50],
  surfaceVariant: AIAF_COLORS.neutral[100],
  text: AIAF_COLORS.neutral[900],
  textSecondary: AIAF_COLORS.neutral[600],
  textTertiary: AIAF_COLORS.neutral[400],
  border: AIAF_COLORS.neutral[200],
  primary: AIAF_COLORS.primary[500],
  secondary: AIAF_COLORS.secondary[500],
  card: AIAF_COLORS.white,
  skeleton: AIAF_COLORS.neutral[200],
  error: AIAF_COLORS.accent.red,
  success: AIAF_COLORS.accent.green,
  overlay: 'rgba(0,0,0,0.4)',
};

export const darkTheme: ThemeColors = {
  background: '#0F172A',
  surface: '#1E293B',
  surfaceVariant: '#334155',
  text: '#F1F5F9',
  textSecondary: '#94A3B8',
  textTertiary: '#64748B',
  border: '#334155',
  primary: '#60A5FA',
  secondary: '#FBBF24',
  card: '#1E293B',
  skeleton: '#334155',
  error: '#FCA5A5',
  success: '#6EE7B7',
  overlay: 'rgba(0,0,0,0.7)',
};

export function getTheme(isDark: boolean): ThemeColors {
  return isDark ? darkTheme : lightTheme;
}
