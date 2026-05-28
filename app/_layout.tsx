import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryClientProvider } from '@tanstack/react-query';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { initializeFirebaseApp } from '../services/firebase';
import { queryClient } from '../services/offline';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';
import { ThemeContextProvider } from '../components/layout/ThemeProvider';
import { ErrorBoundary } from '../components/ui/ErrorBoundary';
import { useDeepLinks } from '../utils/deepLinks';
import { useBiometricAuth } from '../hooks/useBiometricAuth';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const { theme } = useUIStore();
  const loadUser = useAuthStore((s) => s.loadUser);

  useDeepLinks();
  useBiometricAuth();

  useEffect(() => {
    initializeFirebaseApp();
    loadUser();
  }, []);

  const isDark = theme === 'system' ? colorScheme === 'dark' : theme === 'dark';

  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <QueryClientProvider client={queryClient}>
          <SafeAreaProvider>
            <ThemeContextProvider>
              <StatusBar style={isDark ? 'light' : 'dark'} />
              <Stack screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
              }}>
                <Stack.Screen name="(auth)" />
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="about" />
                <Stack.Screen name="notifications" />
                <Stack.Screen name="offres/[id]" />
                <Stack.Screen name="offres/reserver" />
                <Stack.Screen name="projets/[id]" />
                <Stack.Screen name="projets/souscrire" />
                <Stack.Screen name="projets/demande-personnalisee" />
                <Stack.Screen name="compte/dashboard" />
                <Stack.Screen name="compte/mes-reservations" />
                <Stack.Screen name="compte/mes-projets" />
                <Stack.Screen name="compte/documents" />
                <Stack.Screen name="compte/parametres" />
              </Stack>
              <Toast />
            </ThemeContextProvider>
          </SafeAreaProvider>
        </QueryClientProvider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
}
