import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const BIOMETRIC_KEY = 'biometric_enabled';
const BIOMETRIC_USER_KEY = 'biometric_user_id';

export const biometricService = {
  async isAvailable(): Promise<boolean> {
    if (Platform.OS === 'web') return false;
    const compatible = await LocalAuthentication.hasHardwareAsync();
    if (!compatible) return false;
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    return enrolled;
  },

  async getBiometricType(): Promise<'face' | 'fingerprint' | 'iris' | null> {
    try {
      const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
      if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) return 'face';
      if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) return 'fingerprint';
      if (types.includes(LocalAuthentication.AuthenticationType.IRIS)) return 'iris';
      return null;
    } catch {
      return null;
    }
  },

  async authenticate(reason?: string): Promise<boolean> {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: reason || 'Authentifiez-vous pour continuer',
        fallbackLabel: 'Utiliser le code',
        cancelLabel: 'Annuler',
        disableDeviceFallback: false,
      });
      return result.success;
    } catch {
      return false;
    }
  },

  async enable(userId: string): Promise<void> {
    await SecureStore.setItemAsync(BIOMETRIC_KEY, 'true');
    await SecureStore.setItemAsync(BIOMETRIC_USER_KEY, userId);
  },

  async disable(): Promise<void> {
    await SecureStore.deleteItemAsync(BIOMETRIC_KEY);
    await SecureStore.deleteItemAsync(BIOMETRIC_USER_KEY);
  },

  async isEnabled(): Promise<boolean> {
    try {
      const val = await SecureStore.getItemAsync(BIOMETRIC_KEY);
      return val === 'true';
    } catch {
      return false;
    }
  },

  async getStoredUserId(): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(BIOMETRIC_USER_KEY);
    } catch {
      return null;
    }
  },

  async authenticateAndLogin(): Promise<{ success: boolean; userId?: string }> {
    const isEnabled = await this.isEnabled();
    if (!isEnabled) return { success: false };

    const authenticated = await this.authenticate('Connectez-vous avec votre empreinte ou visage');
    if (!authenticated) return { success: false };

    const userId = await this.getStoredUserId();
    return { success: true, userId: userId || undefined };
  },
};
