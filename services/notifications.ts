import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { getFirebaseApp } from './firebase';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import { firestoreService } from './firestore';
import { where, orderBy, limit } from 'firebase/firestore';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const notificationService = {
  async registerForPushNotifications(): Promise<string | null> {
    if (Platform.OS === 'web') return null;

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.log('[Notifications] Permission non accordée');
      return null;
    }

    try {
      const tokenData = await Notifications.getExpoPushTokenAsync({
        projectId: process.env.EXPO_PUBLIC_EAS_PROJECT_ID,
      });
      return tokenData.data;
    } catch (error) {
      console.error('[Notifications] Erreur récupération token:', error);
      return null;
    }
  },

  async setupFCM() {
    if (Platform.OS === 'web') return;
    try {
      const { app } = getFirebaseApp();
      if (!app) return null;
      const messaging = getMessaging(app);
      const fcmToken = await getToken(messaging, {
        vapidKey: process.env.EXPO_PUBLIC_FCM_VAPID_KEY,
      });
      return fcmToken;
    } catch (error) {
      console.error('[FCM] Erreur setup:', error);
      return null;
    }
  },

  onMessageReceived(callback: (notification: any) => void) {
    try {
      const { app } = getFirebaseApp();
      if (app) {
        const messaging = getMessaging(app);
        onMessage(messaging, callback);
      }
    } catch (error) {
      console.error('[FCM] Erreur onMessage:', error);
    }
  },

  async scheduleLocalNotification(title: string, body: string, data?: any) {
    await Notifications.scheduleNotificationAsync({
      content: { title, body, data },
      trigger: null,
    });
  },

  async getRecentByUser(userId: string, max = 5) {
    return firestoreService.getMany<import('../types').AppNotification>('notifications', [
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(max),
    ]);
  },

  async getUnreadCount(userId: string): Promise<number> {
    const items = await firestoreService.getMany<import('../types').AppNotification>('notifications', [
      where('userId', '==', userId),
      where('isRead', '==', false),
    ]);
    return items.length;
  },

  async markAsRead(id: string) {
    await firestoreService.update('notifications', id, { isRead: true });
  },

  async markAllAsRead(userId: string) {
    const unread = await firestoreService.getMany<import('../types').AppNotification>('notifications', [
      where('userId', '==', userId),
      where('isRead', '==', false),
    ]);
    await Promise.all(unread.map((n) => firestoreService.update('notifications', n.id, { isRead: true })));
  },
};
