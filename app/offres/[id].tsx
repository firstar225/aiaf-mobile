import { View, Text, StyleSheet, ScrollView, Share, Platform } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { AIAFBadge } from '../../components/ui/AIAFBadge';
import { AIAFCard } from '../../components/ui/AIAFCard';
import { ImageGallery } from '../../components/ui/ImageGallery';
import { AIAFMapView, MapPlaceholder } from '../../components/ui/AIAFMap';
import { Header } from '../../components/layout/Header';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { ContactBanner } from '../../components/layout/FAB';
import { formatFCFA } from '../../utils';

export default function OfferDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const images = [
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef',
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9',
  ];

  return (
    <ScreenWrapper noPadding>
      <Header title="Détail" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <ImageGallery images={images} />

        <View style={styles.content}>
          <View style={styles.badgeRow}>
            <AIAFBadge status="disponible" size="md" />
          </View>

          <Text style={styles.type}>TERRAIN</Text>
          <Text style={styles.title}>Terrain résidentiel – Angré</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatFCFA(15000000)}</Text>
            <Text style={styles.surface}>300 m²</Text>
          </View>

          <Text style={styles.location}>Cocody, Angré – Abidjan</Text>

          <AIAFCard style={styles.quickInfo}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Statut</Text>
              <AIAFBadge status="disponible" size="sm" />
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Surface</Text>
              <Text style={styles.infoValue}>300 m²</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Type</Text>
              <Text style={styles.infoValue}>Terrain résidentiel</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Prix au m²</Text>
              <Text style={styles.infoValue}>50 000 FCFA</Text>
            </View>
          </AIAFCard>

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            Magnifique terrain viabilisé situé dans le quartier résidentiel d'Angré, l'un des quartiers les plus prisés de Cocody. Proche de toutes les commodités (écoles, supermarchés, centres de santé). Accès facilité par la nouvelle voie de contournement. Terrain plat, idéal pour construction de villa.
          </Text>

          <Text style={styles.sectionTitle}>Caractéristiques</Text>
          <View style={styles.featuresGrid}>
            {['Titre foncier', 'Viabilisé', 'Clôturé', 'Accès eau', 'Électricité', 'Voirie bitumée'].map((feat, i) => (
              <View key={i} style={styles.featureItem}>
                <Text style={styles.featureCheck}>✓</Text>
                <Text style={styles.featureText}>{feat}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Localisation</Text>
          <AIAFMapView coordinates={{ lat: 5.35, lng: -3.98 }} title="Terrain Angré" description="Cocody, Abidjan" height={220} />

          <View style={styles.spacer} />

          <ContactBanner />

          <View style={styles.actionButtons}>
            <AIAFButton title="Réserver cette offre" onPress={() => router.push(`/offres/reserver?offerId=${id}`)} fullWidth size="lg" />
            <AIAFButton title="Partager" onPress={async () => { try { await Share.share({ message: `Découvrez cette offre AIAF : Terrain résidentiel – Angré à ${formatFCFA(15000000)}` }); } catch {} }} variant="outline" fullWidth size="md" style={{ marginTop: 12 }} />
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { padding: AIAF_SPACING.base, paddingBottom: 60 },
  badgeRow: { marginBottom: AIAF_SPACING.sm },
  type: { fontSize: 12, fontWeight: '600', color: AIAF_COLORS.primary[500], textTransform: 'uppercase', marginBottom: 4 },
  title: { fontSize: 24, fontWeight: '700', color: AIAF_COLORS.neutral[900], marginBottom: AIAF_SPACING.sm },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  price: { fontSize: 28, fontWeight: '800', color: AIAF_COLORS.primary[600] },
  surface: { fontSize: 16, color: AIAF_COLORS.neutral[500] },
  location: { fontSize: 14, color: AIAF_COLORS.neutral[500], marginBottom: AIAF_SPACING.lg },
  quickInfo: { marginBottom: AIAF_SPACING.lg },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: AIAF_COLORS.neutral[100] },
  infoLabel: { fontSize: 14, color: AIAF_COLORS.neutral[600] },
  infoValue: { fontSize: 14, fontWeight: '500', color: AIAF_COLORS.neutral[900] },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: AIAF_COLORS.neutral[900], marginBottom: AIAF_SPACING.md, marginTop: AIAF_SPACING.base },
  description: { fontSize: 14, color: AIAF_COLORS.neutral[600], lineHeight: 22 },
  featuresGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: AIAF_SPACING.sm },
  featureItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: AIAF_COLORS.accent.greenLight, paddingHorizontal: 12, paddingVertical: 6, borderRadius: AIAF_RADIUS.full, gap: 4 },
  featureCheck: { fontSize: 12, color: AIAF_COLORS.accent.green, fontWeight: '700' },
  featureText: { fontSize: 13, color: AIAF_COLORS.accent.green, fontWeight: '500' },
  spacer: { height: AIAF_SPACING.lg },
  actionButtons: { marginTop: AIAF_SPACING.lg },
});
