import { create } from 'zustand';

type ThemeMode = 'light' | 'dark' | 'system';

interface UIState {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (theme: ThemeMode) => void;
}

export const useUIStore = create<UIState>((set) => ({
  theme: 'system',
  isDark: false,
  setTheme: (theme) => set({ theme }),
}));
