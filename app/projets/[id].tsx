import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { AIAFBadge } from '../../components/ui/AIAFBadge';
import { AIAFCard } from '../../components/ui/AIAFCard';
import { AIAFDivider } from '../../components/ui/AIAFDivider';
import { Header } from '../../components/layout/Header';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { formatFCFA, formatDate } from '../../utils';

const projectUpdates = [
  { date: '15 Mai 2026', title: 'Avancement des travaux de viabilisation', description: 'Les travaux de voirie et de réseaux divers avancent conformément au planning. 65% des lots sont déjà viabilisés.', photos: [] },
  { date: '02 Avril 2026', title: 'Début des travaux de terrassement', description: 'Les engins sont sur site. Le terrassement des 200 parcelles a commencé.', photos: [] },
  { date: '10 Mars 2026', title: 'Obtention du permis de lotir', description: 'Le permis de lotir N°2026/PL/012 a été obtenu auprès des autorités compétentes.', photos: [] },
];

export default function ProjectDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <ScreenWrapper noPadding>
      <Header title="Détail du projet" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6' }}
          style={styles.image}
          resizeMode="cover"
        />

        <View style={styles.content}>
          <AIAFBadge status="ouvert_souscription" size="md" />
          <Text style={styles.category}>LOTISSEMENT</Text>
          <Text style={styles.title}>Lotissement Les Cocotiers</Text>
          <Text style={styles.location}>Grand-Bassam</Text>

          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Avancement des travaux</Text>
              <Text style={styles.progressPercent}>65%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '65%' }]} />
            </View>
          </View>

          <AIAFCard style={styles.quickInfo}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Superficie totale</Text>
              <Text style={styles.infoValue}>5 ha</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Nombre de lots</Text>
              <Text style={styles.infoValue}>200</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Lots disponibles</Text>
              <Text style={[styles.infoValue, { color: AIAF_COLORS.accent.green }]}>45</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Prix minimum</Text>
              <Text style={styles.infoValue}>{formatFCFA(5000000)}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Souscripteurs</Text>
              <Text style={styles.infoValue}>155</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Livraison prévue</Text>
              <Text style={styles.infoValue}>Décembre 2026</Text>
            </View>
          </AIAFCard>

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            Un lotissement moderne de 200 parcelles viabilisées situé à Grand-Bassam, 
            à quelques minutes de la plage et des commodités. Chaque parcelle dispose 
            d'un titre foncier individuel. Le projet comprend des voiries bitumées, 
            l'électricité, l'eau potable et un espace vert commun.
          </Text>

          <Text style={styles.sectionTitle}>Caractéristiques</Text>
          <View style={styles.featuresList}>
            {['Titre foncier individuel', 'Viabilisé', 'Voirie bitumée', 'Eau potable', 'Électricité', 'Espace vert'].map((f, i) => (
              <View key={i} style={styles.featureItem}>
                <Text style={styles.featureCheck}>✓</Text>
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Mises à jour</Text>
          {projectUpdates.map((update, i) => (
            <View key={i} style={styles.updateItem}>
              <Text style={styles.updateDate}>{update.date}</Text>
              <Text style={styles.updateTitle}>{update.title}</Text>
              <Text style={styles.updateDesc}>{update.description}</Text>
            </View>
          ))}

          <View style={styles.actionButtons}>
            <AIAFButton
              title="Souscrire à ce projet"
              onPress={() => router.push(`/projets/souscrire?projectId=${id}`)}
              fullWidth
              size="lg"
            />
            <AIAFButton
              title="Demande personnalisée"
              onPress={() => router.push('/projets/demande-personnalisee')}
              variant="outline"
              fullWidth
              size="md"
              style={{ marginTop: 12 }}
            />
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 250 },
  content: { padding: AIAF_SPACING.base, paddingBottom: 60 },
  category: { fontSize: 12, fontWeight: '600', color: AIAF_COLORS.secondary[500], textTransform: 'uppercase', marginTop: 8, marginBottom: 2 },
  title: { fontSize: 24, fontWeight: '700', color: AIAF_COLORS.neutral[900], marginBottom: 4 },
  location: { fontSize: 14, color: AIAF_COLORS.neutral[500], marginBottom: AIAF_SPACING.lg },
  progressSection: { marginBottom: AIAF_SPACING.lg },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressLabel: { fontSize: 13, color: AIAF_COLORS.neutral[600] },
  progressPercent: { fontSize: 13, fontWeight: '700', color: AIAF_COLORS.primary[500] },
  progressBar: { height: 8, backgroundColor: AIAF_COLORS.neutral[200], borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: AIAF_COLORS.primary[500], borderRadius: 4 },
  quickInfo: { marginBottom: AIAF_SPACING.lg },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: AIAF_COLORS.neutral[100] },
  infoLabel: { fontSize: 14, color: AIAF_COLORS.neutral[600] },
  infoValue: { fontSize: 14, fontWeight: '500', color: AIAF_COLORS.neutral[900] },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: AIAF_COLORS.neutral[900], marginBottom: AIAF_SPACING.md, marginTop: AIAF_SPACING.base },
  description: { fontSize: 14, color: AIAF_COLORS.neutral[600], lineHeight: 22 },
  featuresList: { flexDirection: 'row', flexWrap: 'wrap', gap: AIAF_SPACING.sm },
  featureItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: AIAF_COLORS.accent.greenLight, paddingHorizontal: 12, paddingVertical: 6, borderRadius: AIAF_RADIUS.full, gap: 4 },
  featureCheck: { fontSize: 12, color: AIAF_COLORS.accent.green, fontWeight: '700' },
  featureText: { fontSize: 13, color: AIAF_COLORS.accent.green, fontWeight: '500' },
  updateItem: { backgroundColor: AIAF_COLORS.neutral[50], padding: AIAF_SPACING.base, borderRadius: AIAF_RADIUS.md, marginBottom: AIAF_SPACING.sm },
  updateDate: { fontSize: 11, color: AIAF_COLORS.neutral[400], marginBottom: 4 },
  updateTitle: { fontSize: 15, fontWeight: '600', color: AIAF_COLORS.neutral[900], marginBottom: 4 },
  updateDesc: { fontSize: 13, color: AIAF_COLORS.neutral[600], lineHeight: 18 },
  actionButtons: { marginTop: AIAF_SPACING.lg },
});
