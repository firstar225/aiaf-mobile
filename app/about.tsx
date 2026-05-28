import { View, Text, StyleSheet, ScrollView, Linking } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../constants';
import { AIAFButton } from '../components/ui/AIAFButton';
import { AIAFCard } from '../components/ui/AIAFCard';
import { ScreenWrapper } from '../components/layout/ScreenWrapper';
import { API_ENDPOINTS } from '../constants/config';

const team = [
  { name: 'Kouamé Adjo', title: 'Directeur Général', photo: '' },
  { name: 'Marie Koné', title: 'Directrice Commerciale', photo: '' },
  { name: 'Jean Traoré', title: 'Directeur Technique', photo: '' },
  { name: 'Fatou Diallo', title: 'Responsable Juridique', photo: '' },
];

const certifications = [
  'Agrément Ministère de la Construction N°2024/AC/015',
  'Certification ISO 9001:2024',
  'Ordre des Géomètres-Experts de Côte d\'Ivoire',
  'Agrément Promoteur Immobilier N°PI/2024/042',
];

export default function AboutScreen() {
  return (
    <ScreenWrapper scroll>
      <View style={styles.hero}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>AIAF</Text>
        </View>
        <Text style={styles.heroTitle}>Agence Ivoirienne d'Aménagement Foncier</Text>
        <Text style={styles.heroSub}>Votre partenaire de confiance depuis 2010</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notre Histoire</Text>
        <Text style={styles.body}>
          Fondée en 2010 à Abidjan, l'AIAF est née de la vision de professionnels du foncier 
          ivoirien désireux d'apporter transparence et professionnalisme dans le secteur de 
          l'aménagement foncier et de la promotion immobilière en Côte d'Ivoire.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mission & Vision</Text>
        <AIAFCard style={styles.mvCard}>
          <Text style={styles.mvIcon}>🎯</Text>
          <Text style={styles.mvTitle}>Notre Mission</Text>
          <Text style={styles.mvText}>
            Accompagner les particuliers et les entreprises dans la sécurisation de leurs 
            projets fonciers et immobiliers sur tout le territoire ivoirien.
          </Text>
        </AIAFCard>
        <AIAFCard style={styles.mvCard}>
          <Text style={styles.mvIcon}>👁️</Text>
          <Text style={styles.mvTitle}>Notre Vision</Text>
          <Text style={styles.mvText}>
            Devenir le leader ivoirien de l'aménagement foncier et de la promotion 
            immobilière, reconnu pour son intégrité et son expertise.
          </Text>
        </AIAFCard>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Valeurs</Text>
        <View style={styles.valuesGrid}>
          {['Intégrité', 'Transparence', 'Professionnalisme', 'Innovation', 'Proximité', 'Excellence'].map((v, i) => (
            <View key={i} style={styles.valueItem}>
              <Text style={styles.valueText}>{v}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Équipe Dirigeante</Text>
        {team.map((member, i) => (
          <View key={i} style={styles.teamItem}>
            <View style={styles.avatarCirle}>
              <Text style={styles.avatarInitial}>{member.name.split(' ').map(n => n[0]).join('')}</Text>
            </View>
            <View>
              <Text style={styles.teamName}>{member.name}</Text>
              <Text style={styles.teamTitle}>{member.title}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Agréments & Certifications</Text>
        {certifications.map((cert, i) => (
          <View key={i} style={styles.certItem}>
            <Text style={styles.certIcon}>✓</Text>
            <Text style={styles.certText}>{cert}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Localisation</Text>
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapIcon}>📍</Text>
          <Text style={styles.mapAddress}>Cocody, Angré 7ème Tranche</Text>
          <Text style={styles.mapAddress}>Abidjan, Côte d'Ivoire</Text>
          <Text style={styles.mapHint}>Appuyez pour ouvrir dans Google Maps</Text>
        </View>
      </View>

      <View style={styles.ctaSection}>
        <Text style={styles.ctaTitle}>Prenez rendez-vous</Text>
        <Text style={styles.ctaText}>Rencontrez nos experts dans nos locaux</Text>
        <AIAFButton title="Prendre rendez-vous" onPress={() => Linking.openURL(`tel:${API_ENDPOINTS.PHONE_NUMBER}`)} fullWidth size="lg" />
        <AIAFButton title="Nous contacter" onPress={() => Linking.openURL(`https://wa.me/${API_ENDPOINTS.WHATSAPP_NUMBER}`)} variant="outline" fullWidth size="md" style={{ marginTop: 12 }} />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', paddingVertical: 32 },
  logoCircle: { width: 100, height: 100, borderRadius: 25, backgroundColor: AIAF_COLORS.primary[500], alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  logoText: { fontSize: 36, fontWeight: '800', color: AIAF_COLORS.white },
  heroTitle: { fontSize: 22, fontWeight: '700', color: AIAF_COLORS.neutral[900], textAlign: 'center' },
  heroSub: { fontSize: 14, color: AIAF_COLORS.neutral[500], marginTop: 8, textAlign: 'center' },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: AIAF_COLORS.neutral[900], marginBottom: 12 },
  body: { fontSize: 14, color: AIAF_COLORS.neutral[600], lineHeight: 22 },
  mvCard: { padding: 20, marginBottom: 12 },
  mvIcon: { fontSize: 32, marginBottom: 8 },
  mvTitle: { fontSize: 18, fontWeight: '600', color: AIAF_COLORS.neutral[900], marginBottom: 8 },
  mvText: { fontSize: 14, color: AIAF_COLORS.neutral[600], lineHeight: 20 },
  valuesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  valueItem: { backgroundColor: AIAF_COLORS.primary[50], paddingHorizontal: 16, paddingVertical: 10, borderRadius: AIAF_RADIUS.full },
  valueText: { fontSize: 13, fontWeight: '500', color: AIAF_COLORS.primary[600] },
  teamItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: AIAF_COLORS.neutral[100] },
  avatarCirle: { width: 48, height: 48, borderRadius: 24, backgroundColor: AIAF_COLORS.secondary[500], alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  avatarInitial: { fontSize: 16, fontWeight: '700', color: AIAF_COLORS.white },
  teamName: { fontSize: 15, fontWeight: '600', color: AIAF_COLORS.neutral[900] },
  teamTitle: { fontSize: 13, color: AIAF_COLORS.neutral[500] },
  certItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: AIAF_COLORS.neutral[100] },
  certIcon: { fontSize: 16, color: AIAF_COLORS.accent.green, marginRight: 12, fontWeight: '700' },
  certText: { fontSize: 13, color: AIAF_COLORS.neutral[700], flex: 1 },
  mapPlaceholder: { backgroundColor: AIAF_COLORS.neutral[100], padding: 24, borderRadius: AIAF_RADIUS.lg, alignItems: 'center' },
  mapIcon: { fontSize: 40, marginBottom: 12 },
  mapAddress: { fontSize: 14, color: AIAF_COLORS.neutral[600] },
  mapHint: { fontSize: 12, color: AIAF_COLORS.neutral[400], marginTop: 8 },
  ctaSection: { backgroundColor: AIAF_COLORS.primary[50], padding: 24, borderRadius: AIAF_RADIUS.lg, marginBottom: 40, alignItems: 'center' },
  ctaTitle: { fontSize: 20, fontWeight: '700', color: AIAF_COLORS.neutral[900], marginBottom: 8 },
  ctaText: { fontSize: 14, color: AIAF_COLORS.neutral[600], marginBottom: 20, textAlign: 'center' },
});
