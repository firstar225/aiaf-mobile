import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, Linking } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { ServiceCard } from '../../components/cards/ServiceCard';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { Service, SERVICE_CATEGORIES } from '../../types';
import { API_ENDPOINTS } from '../../constants/config';

const services: Service[] = [
  {
    id: '1', title: 'Aménagement Foncier', category: 'amenagement_foncier', icon: 'map-outline', shortDescription: 'Lotissement et parcellisation, topographie et bornage, procédures villageoises (ADU, Cococo, PV...)', description: '', isQuoteRequired: true, subServices: [
      { title: 'Lotissement et parcellisation', description: 'Découpage et aménagement de terrains en lots viabilisés' },
      { title: 'Topographie et bornage', description: 'Relevés topographiques précis et délimitation de propriétés' },
      { title: 'Procédures villageoises', description: 'Accompagnement dans les procédures ADU, Cococo, PV' },
    ], order: 1,
  },
  {
    id: '2', title: 'Promotion Immobilière', category: 'promotion_immobiliere', icon: 'business-outline', shortDescription: 'Vente de terrains sécurisés, maisons/villas, appartements', description: '', price: 'Sur devis', subServices: [
      { title: 'Vente de terrains sécurisés', description: 'Terrains avec titre foncier dans les meilleures zones' },
      { title: 'Vente de maisons / villas', description: 'Maisons et villas modernes clé en main' },
      { title: 'Vente d\'appartements', description: 'Appartements haut standing' },
    ], order: 2,
  },
  {
    id: '3', title: 'Construction & BTP', category: 'construction_btp', icon: 'construct-outline', shortDescription: 'Construction clé en main, rénovation/réhabilitation, maîtrise d\'ouvrage déléguée', description: '', price: 'Sur devis', subServices: [
      { title: 'Construction clé en main', description: 'De la fondation à la remise des clés' },
      { title: 'Rénovation et réhabilitation', description: 'Remise à neuf de biens existants' },
      { title: 'Maîtrise d\'ouvrage déléguée', description: 'Pilotage technique de vos projets' },
    ], order: 3,
  },
  {
    id: '4', title: 'Services Fonciers & Juridiques', category: 'services_fonciers', icon: 'document-text-outline', shortDescription: 'Titre Foncier (TF, CF, ACD), due diligence, intermédiation et négociation', description: '', isQuoteRequired: true, subServices: [
      { title: 'Aide à l\'obtention de Titre Foncier', description: 'TF, CF, ACD - toutes les démarches' },
      { title: 'Due diligence foncière', description: 'Vérification complète de la situation foncière' },
      { title: 'Intermédiation et négociation', description: 'Accompagnement dans vos transactions' },
    ], order: 4,
  },
  {
    id: '5', title: 'Digital & Conseils', category: 'digital_conseils', icon: 'trending-up-outline', shortDescription: 'Conseil en investissement immobilier, gestion de patrimoine, études de faisabilité', description: '', price: 'Sur devis', subServices: [
      { title: 'Conseil en investissement immobilier', description: 'Stratégie d\'investissement sur-mesure' },
      { title: 'Gestion de patrimoine immobilier', description: 'Optimisation et valorisation de votre patrimoine' },
      { title: 'Études de faisabilité', description: 'Analyses techniques et financières' },
    ], order: 5,
  },
  {
    id: '6', title: 'Gestion Locative', category: 'gestion_locative', icon: 'home-outline', shortDescription: 'Gestion de biens locatifs, syndic de copropriété, entretien et maintenance', description: '', price: 'À partir de 8% du loyer', subServices: [
      { title: 'Gestion de biens locatifs', description: 'Recherche locataires, encaissements, suivi' },
      { title: 'Syndic de copropriété', description: 'Gestion complète des copropriétés' },
      { title: 'Entretien et maintenance', description: 'Service après-vente et maintenance' },
    ], order: 6,
  },
];

export default function ServicesScreen() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const renderItem = ({ item }: { item: Service }) => (
    <View>
      <ServiceCard service={item} onPress={() => setSelectedId(selectedId === item.id ? null : item.id)} />
      {selectedId === item.id && (
        <View style={styles.subServices}>
          {item.subServices.map((sub, idx) => (
            <View key={idx} style={styles.subServiceItem}>
              <Text style={styles.subServiceTitle}>{sub.title}</Text>
              <Text style={styles.subServiceDesc}>{sub.description}</Text>
            </View>
          ))}
          <AIAFButton title="Demander ce service" onPress={() => Linking.openURL(`tel:${API_ENDPOINTS.PHONE_NUMBER}`)} fullWidth style={{ marginTop: 12 }} />
        </View>
      )}
    </View>
  );

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.title}>Nos Services</Text>
        <Text style={styles.subtitle}>Découvrez toute l'expertise AIAF</Text>
      </View>
      <FlatList
        data={services}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: AIAF_SPACING.lg,
    marginTop: AIAF_SPACING.md,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: AIAF_COLORS.neutral[900],
  },
  subtitle: {
    fontSize: 14,
    color: AIAF_COLORS.neutral[500],
    marginTop: 4,
  },
  list: {
    paddingBottom: 32,
  },
  subServices: {
    backgroundColor: AIAF_COLORS.neutral[50],
    marginTop: -8,
    marginBottom: 12,
    padding: AIAF_SPACING.base,
    borderBottomLeftRadius: AIAF_RADIUS.md,
    borderBottomRightRadius: AIAF_RADIUS.md,
    borderLeftWidth: 3,
    borderLeftColor: AIAF_COLORS.primary[500],
  },
  subServiceItem: {
    marginBottom: AIAF_SPACING.md,
  },
  subServiceTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: AIAF_COLORS.neutral[900],
    marginBottom: 2,
  },
  subServiceDesc: {
    fontSize: 13,
    color: AIAF_COLORS.neutral[500],
  },
});
