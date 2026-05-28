import { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, RefreshControl, Linking } from 'react-native';
import { Link, router } from 'expo-router';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { ServiceGridCard } from '../../components/cards/ServiceCard';
import { ProjectCard } from '../../components/cards/ProjectCard';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { FAB } from '../../components/layout/FAB';
import { NewsList } from '../../components/cards/NewsList';
import { AnimatedStats, FadeInView } from '../../components/ui/AIAFAnimations';
import { useAuth } from '../../hooks/useAuth';
import { Service, Project } from '../../types';
import { API_ENDPOINTS } from '../../constants/config';

function mockTimestamp(date: string) {
  const d = new Date(date);
  return { seconds: Math.floor(d.getTime() / 1000), nanoseconds: 0, toDate: () => d } as any;
}

const stats = [
  { label: 'Projets réalisés', value: '150+' },
  { label: 'Clients satisfaits', value: '500+' },
  { label: "Années d'expérience", value: '15+' },
  { label: 'Hectares aménagés', value: '200+' },
];

const sampleServices: Service[] = [
  { id: '1', title: 'Aménagement Foncier', category: 'amenagement_foncier', icon: 'map-outline', shortDescription: 'Lotissement, topographie', description: '', subServices: [], order: 1 },
  { id: '2', title: 'Promotion Immobilière', category: 'promotion_immobiliere', icon: 'business-outline', shortDescription: 'Vente terrains, maisons', description: '', subServices: [], order: 2 },
  { id: '3', title: 'Construction & BTP', category: 'construction_btp', icon: 'construct-outline', shortDescription: 'Construction clé en main', description: '', subServices: [], order: 3 },
  { id: '4', title: 'Services Fonciers', category: 'services_fonciers', icon: 'document-text-outline', shortDescription: 'Titres fonciers, juridique', description: '', subServices: [], order: 4 },
];

const sampleProjects: Project[] = [
  {
    id: '1', title: 'Lotissement Les Cocotiers', category: 'lotissement', status: 'ouvert_souscription', description: '', location: 'Grand-Bassam', totalArea: 50000, totalUnits: 200, availableUnits: 45,     startDate: mockTimestamp('2025-01-15'), deliveryDate: mockTimestamp('2026-06-30'), progressPercent: 65, minInvestment: 5000000, images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6'], gallery: [], documents: [], features: [], updates: [], subscribers: 155,
  },
  {
    id: '2', title: "Résidence Les Jardins d'Abidjan", category: 'construction', status: 'en_cours', description: '', location: 'Cocody, Abidjan', totalArea: 15000, totalUnits: 48, availableUnits: 12, startDate: mockTimestamp('2025-06-01'), deliveryDate: mockTimestamp('2027-03-31'), progressPercent: 40, minInvestment: 25000000, images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9'], gallery: [], documents: [], features: [], updates: [], subscribers: 36,
  },
];

export default function HomeScreen() {
  const { user, isAuthenticated } = useAuth();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 1500));
    setRefreshing(false);
  }, []);

  return (
    <ScreenWrapper noPadding>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={AIAF_COLORS.primary[500]} />}
      >
        <FadeInView>
          <View style={styles.heroSection}>
            <View style={styles.heroOverlay}>
              <Text style={styles.heroTitle}>AIAF</Text>
              <Text style={styles.heroSubtitle}>Agence Ivoirienne d'Aménagement Foncier</Text>
              <Text style={styles.heroDesc}>Votre partenaire de confiance pour l'immobilier et l'aménagement foncier en Côte d'Ivoire</Text>
              <TouchableOpacity style={styles.heroButton} onPress={() => router.push('/(tabs)/offres')} accessibilityLabel="Découvrir nos offres" accessibilityRole="button">
                <Text style={styles.heroButtonText}>Découvrir nos offres</Text>
              </TouchableOpacity>
            </View>
          </View>
        </FadeInView>

        <View style={styles.section} accessibilityLabel="Qui sommes-nous">
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Qui sommes-nous</Text>
            <Link href="/about" style={styles.seeAll} accessibilityLabel="En savoir plus sur AIAF">En savoir plus</Link>
          </View>
          <Text style={styles.aboutText}>
            L'AIAF est une société ivoirienne spécialisée dans l'aménagement foncier, la promotion immobilière et la construction. Depuis plus de 15 ans, nous accompagnons les particuliers et les entreprises dans leurs projets fonciers et immobiliers sur tout le territoire ivoirien.
          </Text>
        </View>

        <View style={styles.statsPadding}>
          <AnimatedStats stats={stats} />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Nos Services</Text>
            <Link href="/(tabs)/services" style={styles.seeAll}>Voir tout</Link>
          </View>
          <View style={styles.servicesGrid}>
            {sampleServices.map((service) => (
              <ServiceGridCard key={service.id} service={service} onPress={() => router.push('/(tabs)/services')} />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Projets en vedette</Text>
            <Link href="/(tabs)/projets" style={styles.seeAll}>Voir tout</Link>
          </View>
          {sampleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onPress={() => router.push(`/projets/${project.id}`)} />
          ))}
        </View>

        <View style={styles.section}>
          <NewsList onSeeAll={() => {}} />
        </View>

        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>Un projet immobilier ?</Text>
          <Text style={styles.ctaText}>Contactez nos conseillers dès maintenant</Text>
          <AIAFButton title="Contacter un conseiller" onPress={() => Linking.openURL(`https://wa.me/${API_ENDPOINTS.WHATSAPP_NUMBER}`)} size="lg" fullWidth />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>AIAF © {new Date().getFullYear()}</Text>
          <View style={styles.socialRow}>
            <Text style={styles.socialIcon}>in</Text>
            <Text style={styles.socialIcon}>f</Text>
            <Text style={styles.socialIcon}>x</Text>
            <Text style={styles.socialIcon}>yt</Text>
          </View>
        </View>
      </ScrollView>

      <FAB />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  heroSection: { height: 420, backgroundColor: AIAF_COLORS.primary[700], justifyContent: 'flex-end' },
  heroOverlay: { padding: AIAF_SPACING.xl, paddingBottom: 40 },
  heroTitle: { fontSize: 42, fontWeight: '800', color: AIAF_COLORS.white, letterSpacing: 2 },
  heroSubtitle: { fontSize: 16, color: AIAF_COLORS.primary[200], marginBottom: 12 },
  heroDesc: { fontSize: 14, color: AIAF_COLORS.primary[100], lineHeight: 20, marginBottom: 24 },
  heroButton: { backgroundColor: AIAF_COLORS.secondary[500], paddingVertical: 14, paddingHorizontal: 28, borderRadius: AIAF_RADIUS.md, alignSelf: 'flex-start' },
  heroButtonText: { color: AIAF_COLORS.white, fontWeight: '600', fontSize: 15 },
  section: { padding: AIAF_SPACING.base },
  statsPadding: { paddingHorizontal: AIAF_SPACING.base, marginBottom: AIAF_SPACING.lg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: AIAF_SPACING.base },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: AIAF_COLORS.neutral[900] },
  seeAll: { fontSize: 14, color: AIAF_COLORS.primary[500], fontWeight: '500' },
  aboutText: { fontSize: 14, color: AIAF_COLORS.neutral[600], lineHeight: 22 },
  servicesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  ctaSection: { backgroundColor: AIAF_COLORS.secondary[50], margin: AIAF_SPACING.base, padding: AIAF_SPACING.xl, borderRadius: AIAF_RADIUS.lg, alignItems: 'center' },
  ctaTitle: { fontSize: 20, fontWeight: '700', color: AIAF_COLORS.neutral[900], marginBottom: 8 },
  ctaText: { fontSize: 14, color: AIAF_COLORS.neutral[600], marginBottom: 20 },
  footer: { alignItems: 'center', padding: AIAF_SPACING.xl, paddingBottom: 100 },
  footerText: { fontSize: 12, color: AIAF_COLORS.neutral[400], marginBottom: AIAF_SPACING.md },
  socialRow: { flexDirection: 'row', gap: AIAF_SPACING.lg },
  socialIcon: { fontSize: 16, fontWeight: '700', color: AIAF_COLORS.neutral[400] },
});
