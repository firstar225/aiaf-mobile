import { useEffect } from 'react';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { QueryClient } from '@tanstack/react-query';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';

interface OfflineState {
  isOnline: boolean;
  lastSyncAt: string | null;
  pendingActions: number;
  setOnline: (online: boolean) => void;
  setLastSync: () => void;
}

export const useOfflineStore = create<OfflineState>()(
  persist(
    (set) => ({
      isOnline: true,
      lastSyncAt: null,
      pendingActions: 0,
      setOnline: (online) => set({ isOnline: online }),
      setLastSync: () => set({ lastSyncAt: new Date().toISOString() }),
    }),
    {
      name: 'aiaf-offline-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ lastSyncAt: state.lastSyncAt }),
    }
  )
);

export function useOfflineSync(queryClient: QueryClient) {
  const { setOnline, setLastSync } = useOfflineStore();

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const online = state.isConnected ?? true;
      setOnline(online);

      if (online) {
        queryClient.invalidateQueries();
        setLastSync();
      }
    });

    return () => unsubscribe();
  }, [queryClient]);

  return useOfflineStore();
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      retry: 2,
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
    },
  },
});
