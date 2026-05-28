import { useEffect, useRef, useCallback } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { biometricService } from '../services/biometric';
import { useAuthStore } from '../store/authStore';

export function useBiometricAuth() {
  const appState = useRef(AppState.currentState);
  const { isAuthenticated, logout } = useAuthStore();

  const checkBiometric = useCallback(async () => {
    if (!isAuthenticated) return;
    const isEnabled = await biometricService.isEnabled();
    if (!isEnabled) return;
    const result = await biometricService.authenticate('Vérification de sécurité');
    if (!result) {
      await logout();
    }
  }, [isAuthenticated, logout]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      if (appState.current === 'background' && nextAppState === 'active') {
        checkBiometric();
      }
      appState.current = nextAppState;
    });

    return () => subscription.remove();
  }, [checkBiometric]);

  return { checkBiometric };
}
