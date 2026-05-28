import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { AIAFCard } from '../../components/ui/AIAFCard';
import { Header } from '../../components/layout/Header';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { useAuth } from '../../hooks/useAuth';
import { useDashboard } from '../../hooks/useDashboard';
import { formatFCFA, formatDate } from '../../utils';

export default function DashboardScreen() {
  const { user } = useAuth();
  const {
    reservationCount,
    subscriptionCount,
    pendingRequestsCount,
    recentNotifications,
    recommendedOffer,
    isLoading,
    error,
  } = useDashboard();

  const quickActions = [
    { icon: '📋', title: 'Mes réservations', count: reservationCount, route: '/compte/mes-reservations', color: AIAF_COLORS.primary[500] },
    { icon: '🏗️', title: 'Mes projets', count: subscriptionCount, route: '/compte/mes-projets', color: AIAF_COLORS.secondary[500] },
    { icon: '📄', title: 'Mes documents', count: 0, route: '/compte/documents', color: AIAF_COLORS.accent.green },
    { icon: '💬', title: 'Demandes en cours', count: pendingRequestsCount, route: null as any, color: AIAF_COLORS.accent.orange },
  ];

  return (
    <ScreenWrapper noPadding>
      <Header title="Tableau de bord" showBack />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.welcome}>
          <Text style={styles.greeting}>Bonjour,</Text>
          <Text style={styles.userName}>{user?.firstName} {user?.lastName}</Text>
        </View>

        {isLoading ? (
          <ActivityIndicator size="large" color={AIAF_COLORS.primary[500]} style={{ marginVertical: 40 }} />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : (
          <>
            <View style={styles.quickGrid}>
              {quickActions.map((item, i) => (
                <TouchableOpacity key={i} style={styles.quickCard} onPress={() => item.route && router.push(item.route as any)}>
                  <View style={[styles.quickIcon, { backgroundColor: item.color + '15' }]}>
                    <Text style={styles.quickEmoji}>{item.icon}</Text>
                  </View>
                  <Text style={styles.quickTitle}>{item.title}</Text>
                  {item.count > 0 && (
                    <View style={[styles.quickCount, { backgroundColor: item.color }]}>
                      <Text style={styles.quickCountText}>{item.count}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Notifications récentes</Text>
            {recentNotifications.length > 0 ? (
              <AIAFCard>
                {recentNotifications.map((notif, i) => (
                  <View key={notif.id} style={[styles.notifItem, i === recentNotifications.length - 1 && { borderBottomWidth: 0 }]}>
                    <View style={[styles.notifDot, !notif.isRead && { backgroundColor: AIAF_COLORS.primary[500] }, notif.isRead && { backgroundColor: AIAF_COLORS.neutral[300] }]} />
                    <View style={styles.notifContent}>
                      <Text style={styles.notifText}>{notif.body}</Text>
                      <Text style={styles.notifDate}>{formatDate(notif.createdAt)}</Text>
                    </View>
                  </View>
                ))}
              </AIAFCard>
            ) : (
              <Text style={styles.emptyText}>Aucune notification récente</Text>
            )}

            {recommendedOffer && (
              <>
                <Text style={styles.sectionTitle}>Offre recommandée</Text>
                <AIAFCard style={styles.recoCard}>
                  <Text style={styles.recoBadge}>RECOMMANDÉ</Text>
                  <Text style={styles.recoTitle}>{recommendedOffer.title}</Text>
                  <Text style={styles.recoPrice}>{formatFCFA(recommendedOffer.price)}</Text>
                  <AIAFButton title="Voir l'offre" onPress={() => router.push(`/offres/${recommendedOffer.id}`)} size="sm" />
                </AIAFCard>
              </>
            )}
          </>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { padding: AIAF_SPACING.base, paddingBottom: 60 },
  welcome: { marginBottom: AIAF_SPACING.xl, marginTop: AIAF_SPACING.md },
  greeting: { fontSize: 16, color: AIAF_COLORS.neutral[500] },
  userName: { fontSize: 26, fontWeight: '700', color: AIAF_COLORS.neutral[900] },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: AIAF_SPACING.xl },
  quickCard: { width: '47%', backgroundColor: AIAF_COLORS.white, borderRadius: AIAF_RADIUS.lg, padding: 16, borderWidth: 1, borderColor: AIAF_COLORS.neutral[200], position: 'relative' },
  quickIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  quickEmoji: { fontSize: 22 },
  quickTitle: { fontSize: 14, fontWeight: '600', color: AIAF_COLORS.neutral[900] },
  quickCount: { position: 'absolute', top: 12, right: 12, width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  quickCountText: { fontSize: 11, fontWeight: '700', color: AIAF_COLORS.white },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: AIAF_COLORS.neutral[900], marginBottom: AIAF_SPACING.md, marginTop: AIAF_SPACING.sm },
  notifItem: { flexDirection: 'row', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: AIAF_COLORS.neutral[100] },
  notifDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: AIAF_COLORS.primary[500], marginTop: 6 },
  notifContent: { flex: 1 },
  notifText: { fontSize: 14, color: AIAF_COLORS.neutral[700], lineHeight: 19 },
  notifDate: { fontSize: 12, color: AIAF_COLORS.neutral[400], marginTop: 4 },
  recoCard: { backgroundColor: AIAF_COLORS.primary[50], borderColor: AIAF_COLORS.primary[200], borderWidth: 1 },
  recoBadge: { fontSize: 10, fontWeight: '700', color: AIAF_COLORS.primary[500], textTransform: 'uppercase', marginBottom: 4 },
  recoTitle: { fontSize: 16, fontWeight: '600', color: AIAF_COLORS.neutral[900], marginBottom: 4 },
  recoPrice: { fontSize: 20, fontWeight: '700', color: AIAF_COLORS.primary[600], marginBottom: 12 },
  errorText: { fontSize: 14, color: AIAF_COLORS.accent.red, textAlign: 'center', marginVertical: 40 },
  emptyText: { fontSize: 14, color: AIAF_COLORS.neutral[400], textAlign: 'center', marginVertical: 20 },
});
