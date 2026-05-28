import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../constants';
import { AppNotification } from '../types';

const sampleNotifications: AppNotification[] = [
  { id: '1', userId: '', category: 'RESERVATION', title: 'Réservation confirmée', body: 'Votre visite pour le terrain à Angré est confirmée pour le 15 juin.', isRead: false, createdAt: { seconds: Date.now() / 1000 - 86400, nanoseconds: 0 } },
  { id: '2', userId: '', category: 'PROJECT_UPDATE', title: 'Avancement chantier', body: 'Le lotissement Les Cocotiers est à 65% d\'avancement.', isRead: false, createdAt: { seconds: Date.now() / 1000 - 172800, nanoseconds: 0 } },
  { id: '3', userId: '', category: 'NEW_OFFER', title: 'Nouvelle offre disponible', body: 'Un nouveau terrain est disponible à Bingerville.', isRead: true, createdAt: { seconds: Date.now() / 1000 - 259200, nanoseconds: 0 } },
  { id: '4', userId: '', category: 'PAYMENT', title: 'Paiement reçu', body: 'Votre paiement de 500 000 FCFA a bien été reçu.', isRead: true, createdAt: { seconds: Date.now() / 1000 - 345600, nanoseconds: 0 } },
];

const categoryIcons: Record<string, string> = {
  RESERVATION: '📋',
  PROJECT_UPDATE: '🏗️',
  NEW_OFFER: '🏷️',
  PAYMENT: '💰',
  DOCUMENTS: '📄',
  PROMO: '🎉',
};

export default function NotificationsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(sampleNotifications);

  const handleMarkAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }, []);

  const handleNotificationPress = useCallback((item: AppNotification) => {
    if (item.category === 'RESERVATION') {
      router.push('/compte/mes-reservations');
    } else if (item.category === 'PROJECT_UPDATE') {
      router.push('/compte/mes-projets');
    } else if (item.category === 'PAYMENT') {
      router.push('/compte/dashboard');
    } else {
      router.push('/compte/parametres');
    }
  }, [router]);

  const renderItem = ({ item }: { item: AppNotification }) => (
    <TouchableOpacity style={[styles.item, !item.isRead && styles.itemUnread]} onPress={() => handleNotificationPress(item)}>
      <Text style={styles.icon}>{categoryIcons[item.category] || '🔔'}</Text>
      <View style={styles.content}>
        <Text style={[styles.title, !item.isRead && styles.titleUnread]}>{item.title}</Text>
        <Text style={styles.body} numberOfLines={2}>{item.body}</Text>
        <Text style={styles.date}>
          {          new Date(item.createdAt.seconds * 1000).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
        </Text>
      </View>
      {!item.isRead && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity onPress={handleMarkAllRead}>
          <Text style={styles.markAll}>Tout marquer comme lu</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, marginTop: 8 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: AIAF_COLORS.neutral[900] },
  markAll: { fontSize: 13, color: AIAF_COLORS.primary[500] },
  list: { paddingBottom: 32 },
  item: { flexDirection: 'row', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: AIAF_COLORS.neutral[100], alignItems: 'flex-start' },
  itemUnread: { backgroundColor: AIAF_COLORS.primary[50] },
  icon: { fontSize: 24, marginRight: 14, marginTop: 2 },
  content: { flex: 1 },
  title: { fontSize: 15, fontWeight: '500', color: AIAF_COLORS.neutral[900] },
  titleUnread: { fontWeight: '700' },
  body: { fontSize: 13, color: AIAF_COLORS.neutral[600], lineHeight: 18, marginTop: 2 },
  date: { fontSize: 11, color: AIAF_COLORS.neutral[400], marginTop: 4 },
  unreadDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: AIAF_COLORS.primary[500], marginTop: 8 },
});
