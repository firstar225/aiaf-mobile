import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';

export const storageService = {
  async setToken(token: string) {
    if (Platform.OS === 'web') {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      await SecureStore.setItemAsync(TOKEN_KEY, token);
    }
  },

  async getToken(): Promise<string | null> {
    if (Platform.OS === 'web') {
      return localStorage.getItem(TOKEN_KEY);
    }
    try {
      return await SecureStore.getItemAsync(TOKEN_KEY);
    } catch {
      return null;
    }
  },

  async removeToken() {
    if (Platform.OS === 'web') {
      localStorage.removeItem(TOKEN_KEY);
    } else {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
    }
  },

  async setUserData(data: any) {
    if (Platform.OS === 'web') {
      localStorage.setItem(USER_KEY, JSON.stringify(data));
    } else {
      await SecureStore.setItemAsync(USER_KEY, JSON.stringify(data));
    }
  },

  async getUserData<T>(): Promise<T | null> {
    try {
      if (Platform.OS === 'web') {
        const val = localStorage.getItem(USER_KEY);
        return val ? JSON.parse(val) : null;
      }
      const val = await SecureStore.getItemAsync(USER_KEY);
      return val ? JSON.parse(val) : null;
    } catch {
      return null;
    }
  },

  async removeUserData() {
    if (Platform.OS === 'web') {
      localStorage.removeItem(USER_KEY);
    } else {
      await SecureStore.deleteItemAsync(USER_KEY);
    }
  },
};
