import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { AIAFCard } from '../../components/ui/AIAFCard';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { Header } from '../../components/layout/Header';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';

const documents = [
  { id: '1', name: 'Contrat de réservation – Angré', type: 'contrat', date: '15 Mai 2026', size: '2.3 MB' },
  { id: '2', name: 'Reçu d\'acompte – 500 000 FCFA', type: 'recu', date: '15 Mai 2026', size: '0.8 MB' },
  { id: '3', name: 'Plan du lot – Les Cocotiers', type: 'plan', date: '10 Avril 2026', size: '4.1 MB' },
];

const docIcons: Record<string, string> = {
  contrat: '📝',
  recu: '🧾',
  plan: '📐',
  titre_foncier: '📜',
  etude: '📊',
};

export default function DocumentsScreen() {
  const handleOpenDocument = (item: typeof documents[0]) => {
    Alert.alert(
      item.name,
      `Type : ${item.type}\nDate : ${item.date}\nTaille : ${item.size}\n\nLe téléchargement des documents sera disponible prochainement.`,
      [{ text: 'OK' }]
    );
  };

  const renderItem = ({ item }: { item: typeof documents[0] }) => (
    <TouchableOpacity style={styles.docItem} onPress={() => handleOpenDocument(item)}>
      <Text style={styles.docIcon}>{docIcons[item.type] || '📄'}</Text>
      <View style={styles.docInfo}>
        <Text style={styles.docName}>{item.name}</Text>
        <Text style={styles.docMeta}>{item.date} • {item.size}</Text>
      </View>
      <Text style={styles.docAction}>⬇</Text>
    </TouchableOpacity>
  );

  return (
    <ScreenWrapper noPadding>
      <Header title="Mes documents" />
      <FlatList
        data={documents}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Aucun document</Text>
            <Text style={styles.emptyText}>Vos documents apparaîtront ici après vos réservations</Text>
          </View>
        }
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  list: { padding: AIAF_SPACING.base, paddingBottom: 60 },
  docItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: AIAF_COLORS.neutral[100] },
  docIcon: { fontSize: 28, marginRight: AIAF_SPACING.md },
  docInfo: { flex: 1 },
  docName: { fontSize: 14, fontWeight: '500', color: AIAF_COLORS.neutral[900], marginBottom: 2 },
  docMeta: { fontSize: 12, color: AIAF_COLORS.neutral[400] },
  docAction: { fontSize: 20, color: AIAF_COLORS.primary[500] },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: AIAF_COLORS.neutral[900] },
  emptyText: { fontSize: 14, color: AIAF_COLORS.neutral[500], marginTop: 8, textAlign: 'center' },
});
