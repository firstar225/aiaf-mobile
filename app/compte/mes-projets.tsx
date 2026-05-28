import { View, Text, StyleSheet, FlatList } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { AIAFBadge } from '../../components/ui/AIAFBadge';
import { AIAFCard } from '../../components/ui/AIAFCard';
import { Header } from '../../components/layout/Header';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { formatFCFA } from '../../utils';

const myProjects = [
  {
    id: '1', title: 'Lotissement Les Cocotiers', status: 'en_cours', investment: 5000000, balance: 3500000,
    progressPercent: 30, nextPayment: { date: '15 Juin 2026', amount: 1000000 },
  },
];

export default function MyProjectsScreen() {
  const renderItem = ({ item }: { item: typeof myProjects[0] }) => (
    <AIAFCard style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <AIAFBadge status={item.status} />
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Montant investi</Text>
        <Text style={styles.infoValue}>{formatFCFA(item.investment)}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Solde restant</Text>
        <Text style={[styles.infoValue, { color: AIAF_COLORS.accent.orange }]}>{formatFCFA(item.balance)}</Text>
      </View>
      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>Avancement paiement</Text>
          <Text style={styles.progressPercent}>{item.progressPercent}%</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${item.progressPercent}%` }]} />
        </View>
      </View>
      {item.nextPayment && (
        <View style={styles.nextPayment}>
          <Text style={styles.nextLabel}>Prochain paiement</Text>
          <Text style={styles.nextDate}>{item.nextPayment.date} – {formatFCFA(item.nextPayment.amount)}</Text>
        </View>
      )}
    </AIAFCard>
  );

  return (
    <ScreenWrapper noPadding>
      <Header title="Mes projets" />
      <FlatList
        data={myProjects}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Aucune souscription</Text>
            <Text style={styles.emptyText}>Découvrez nos projets ouverts à la souscription</Text>
          </View>
        }
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  list: { padding: AIAF_SPACING.base, paddingBottom: 60 },
  card: { marginBottom: AIAF_SPACING.base },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: '600', color: AIAF_COLORS.neutral[900], flex: 1, marginRight: 8 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: AIAF_COLORS.neutral[100] },
  infoLabel: { fontSize: 14, color: AIAF_COLORS.neutral[600] },
  infoValue: { fontSize: 14, fontWeight: '600', color: AIAF_COLORS.neutral[900] },
  progressSection: { marginTop: 12, marginBottom: 12 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressLabel: { fontSize: 13, color: AIAF_COLORS.neutral[500] },
  progressPercent: { fontSize: 13, fontWeight: '600', color: AIAF_COLORS.primary[500] },
  progressBar: { height: 8, backgroundColor: AIAF_COLORS.neutral[200], borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: AIAF_COLORS.primary[500], borderRadius: 4 },
  nextPayment: { backgroundColor: AIAF_COLORS.secondary[50], padding: 12, borderRadius: AIAF_RADIUS.md },
  nextLabel: { fontSize: 12, color: AIAF_COLORS.neutral[500] },
  nextDate: { fontSize: 14, fontWeight: '600', color: AIAF_COLORS.neutral[900], marginTop: 2 },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: AIAF_COLORS.neutral[900] },
  emptyText: { fontSize: 14, color: AIAF_COLORS.neutral[500], marginTop: 8 },
});
