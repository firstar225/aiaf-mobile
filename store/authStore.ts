import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';
import { authService } from '../services/auth';
import { storageService } from '../services/storage';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (form: any) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithApple: () => Promise<void>;
  logout: () => Promise<void>;
  loadUser: () => Promise<void>;
  clearError: () => void;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,
      error: null,

      login: async (email: string, password: string) => {
        try {
          set({ isLoading: true, error: null });
          await authService.login({ email, password });
          const user = await authService.getCurrentUser();
          if (user) {
            set({ user, isAuthenticated: true, isLoading: false });
          } else {
            set({ isLoading: false });
          }
        } catch (error: any) {
          set({
            isLoading: false,
            error: error.code === 'auth/invalid-credential'
              ? 'Email ou mot de passe incorrect'
              : error.code === 'auth/user-not-found'
              ? 'Aucun compte trouvé avec cet email'
              : 'Erreur de connexion. Veuillez réessayer.',
          });
          throw error;
        }
      },

      register: async (form: any) => {
        try {
          set({ isLoading: true, error: null });
          await authService.register(form);
          const user = await authService.getCurrentUser();
          if (user) {
            set({ user, isAuthenticated: true, isLoading: false });
          } else {
            set({ isLoading: false });
          }
        } catch (error: any) {
          set({
            isLoading: false,
            error: error.code === 'auth/email-already-in-use'
              ? 'Cet email est déjà utilisé'
              : 'Erreur lors de l\'inscription.',
          });
          throw error;
        }
      },

      loginWithGoogle: async () => {
        try {
          set({ isLoading: true, error: null });
          const { socialAuthService } = await import('../services/socialAuth');
          const user = await socialAuthService.signInWithGoogle();
          if (user) {
            set({ user, isAuthenticated: true, isLoading: false });
          }
        } catch (error: any) {
          set({ isLoading: false, error: 'Erreur connexion Google' });
          throw error;
        }
      },

      loginWithApple: async () => {
        try {
          set({ isLoading: true, error: null });
          const { socialAuthService } = await import('../services/socialAuth');
          const user = await socialAuthService.signInWithApple();
          if (user) {
            set({ user, isAuthenticated: true, isLoading: false });
          }
        } catch (error: any) {
          set({ isLoading: false, error: 'Erreur connexion Apple' });
          throw error;
        }
      },

      logout: async () => {
        try {
          await authService.logout();
          set({ user: null, isAuthenticated: false, error: null });
        } catch (error) {
          console.error('[AuthStore] Logout error:', error);
        }
      },

      loadUser: async () => {
        try {
          const userData = await storageService.getUserData<User>();
          if (userData && get().user) {
            set({ isLoading: false });
          } else {
            const current = await authService.getCurrentUser();
            if (current) {
              set({ user: current, isAuthenticated: true, isLoading: false });
            } else {
              set({ isLoading: false });
            }
          }
        } catch {
          set({ isLoading: false });
        }
      },

      clearError: () => set({ error: null }),
      setUser: (user) => set({ user, isAuthenticated: !!user }),
    }),
    {
      name: 'aiaf-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);
