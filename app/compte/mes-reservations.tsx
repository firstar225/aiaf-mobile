import { View, Text, StyleSheet, FlatList, Alert, Linking } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { AIAFBadge } from '../../components/ui/AIAFBadge';
import { AIAFCard } from '../../components/ui/AIAFCard';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { Header } from '../../components/layout/Header';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { formatFCFA, formatDate } from '../../utils';
import { API_ENDPOINTS } from '../../constants/config';

const reservations = [
  { id: '1', title: 'Terrain résidentiel – Angré', price: 15000000, status: 'confirmee', date: new Date('2026-06-15'), time: '10:00', type: 'terrain' },
  { id: '2', title: 'Appartement 3 pièces – Plateau', price: 35000000, status: 'en_attente', date: new Date('2026-05-30'), time: '14:00', type: 'appartement' },
];

export default function MyReservationsScreen() {
  const handleContact = () => {
    Linking.openURL(`tel:${API_ENDPOINTS.PHONE_NUMBER}`);
  };

  const handleCancel = (item: typeof reservations[0]) => {
    Alert.alert(
      'Annuler la réservation',
      `Êtes-vous sûr de vouloir annuler la réservation pour "${item.title}" ?`,
      [
        { text: 'Non', style: 'cancel' },
        { text: 'Oui, annuler', style: 'destructive', onPress: () => {
          // TODO: annuler la réservation dans Firestore
          Alert.alert('Réservation annulée', 'Votre réservation a été annulée.');
        }},
      ]
    );
  };

  const renderItem = ({ item }: { item: typeof reservations[0] }) => (
    <AIAFCard style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardType}>{item.type.toUpperCase()}</Text>
        <AIAFBadge status={item.status} />
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardPrice}>{formatFCFA(item.price)}</Text>
      <View style={styles.cardDetails}>
        <Text style={styles.detail}>📅 {formatDate(item.date)}</Text>
        <Text style={styles.detail}>⏰ {item.time}</Text>
      </View>
      <View style={styles.cardActions}>
        <AIAFButton title="Contacter un conseiller" onPress={handleContact} variant="outline" size="sm" style={{ flex: 1 }} />
        <AIAFButton title="Annuler" onPress={() => handleCancel(item)} variant="ghost" size="sm" />
      </View>
    </AIAFCard>
  );

  return (
    <ScreenWrapper noPadding>
      <Header title="Mes réservations" />
      <FlatList
        data={reservations}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Aucune réservation</Text>
            <Text style={styles.emptyText}>Explorez nos offres et réservez votre bien</Text>
          </View>
        }
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  list: { padding: AIAF_SPACING.base, paddingBottom: 60 },
  card: { marginBottom: AIAF_SPACING.base },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  cardType: { fontSize: 11, fontWeight: '600', color: AIAF_COLORS.primary[500], textTransform: 'uppercase' },
  cardTitle: { fontSize: 16, fontWeight: '600', color: AIAF_COLORS.neutral[900], marginBottom: 4 },
  cardPrice: { fontSize: 18, fontWeight: '700', color: AIAF_COLORS.primary[600], marginBottom: 8 },
  cardDetails: { flexDirection: 'row', gap: 16, marginBottom: 12 },
  detail: { fontSize: 13, color: AIAF_COLORS.neutral[600] },
  cardActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: AIAF_COLORS.neutral[900] },
  emptyText: { fontSize: 14, color: AIAF_COLORS.neutral[500], marginTop: 8 },
});
