import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { ProjectCard } from '../../components/cards/ProjectCard';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { Project } from '../../types';

function mockTimestamp(date: string) {
  const d = new Date(date);
  return { seconds: Math.floor(d.getTime() / 1000), nanoseconds: 0, toDate: () => d } as any;
}

const sampleProjects: Project[] = [
  {
    id: '1', title: 'Lotissement Les Cocotiers', category: 'lotissement', status: 'ouvert_souscription',
    description: 'Un lotissement moderne de 200 parcelles viabilisées à Grand-Bassam. Proche de la plage et des commodités.',
    location: 'Grand-Bassam', totalArea: 50000, totalUnits: 200, availableUnits: 45,
    startDate: mockTimestamp('2025-01-15'), deliveryDate: mockTimestamp('2026-06-30'), progressPercent: 65, minInvestment: 5000000,
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6'], gallery: [], documents: [], features: ['Viabilisé', 'Titre foncier', 'Voirie'], updates: [], subscribers: 155,
  },
  {
    id: '2', title: 'Résidence Les Jardins d\'Abidjan', category: 'construction', status: 'en_cours',
    description: 'Résidence haut standing de 48 appartements à Cocody. Piscine, salle de sport, jardin.',
    location: 'Cocody, Abidjan', totalArea: 15000, totalUnits: 48, availableUnits: 12,
    startDate: mockTimestamp('2025-06-01'), deliveryDate: mockTimestamp('2027-03-31'), progressPercent: 40, minInvestment: 25000000,
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9'], gallery: [], documents: [], features: ['Piscine', 'Parking', 'Sécurité'], updates: [], subscribers: 36,
  },
  {
    id: '3', title: 'Village des Artisans', category: 'btp', status: 'a_venir',
    description: 'Un concept unique de village artisanal à Yamoussoukro. 300 ateliers-boutiques.',
    location: 'Yamoussoukro', totalArea: 100000, totalUnits: 300, availableUnits: 300,
    startDate: mockTimestamp('2026-09-01'), deliveryDate: mockTimestamp('2028-12-31'), progressPercent: 0, minInvestment: 3000000,
    images: ['https://images.unsplash.com/photo-1572120360610-d5fb1a0e1b1b'], gallery: [], documents: [], features: ['Atelier', 'Boutique', 'Parking'], updates: [], subscribers: 0,
  },
  {
    id: '4', title: 'Cité des Fonctionnaires', category: 'construction', status: 'termine',
    description: 'Cité résidentielle de 120 logements pour fonctionnaires à Bouaké.',
    location: 'Bouaké', totalArea: 40000, totalUnits: 120, availableUnits: 0,
    startDate: mockTimestamp('2023-03-01'), deliveryDate: mockTimestamp('2025-12-31'), progressPercent: 100, minInvestment: 12000000,
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c'], gallery: [], documents: [], features: ['École', 'Marché', 'Espace vert'], updates: [], subscribers: 120,
  },
];

const tabs = [
  { key: 'tous', label: 'Tous' },
  { key: 'ouvert_souscription', label: 'Ouverts' },
  { key: 'en_cours', label: 'En cours' },
  { key: 'a_venir', label: 'À venir' },
];

export default function ProjectsScreen() {
  const [activeTab, setActiveTab] = useState('tous');

  const filtered = activeTab === 'tous'
    ? sampleProjects
    : sampleProjects.filter((p) => p.status === activeTab);

  const renderItem = ({ item }: { item: Project }) => (
    <Link href={`/projets/${item.id}`} asChild>
      <TouchableOpacity>
        <ProjectCard project={item} />
      </TouchableOpacity>
    </Link>
  );

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.title}>Projets</Text>
        <Text style={styles.subtitle}>Découvrez nos projets en cours et à venir</Text>
      </View>

      <View style={styles.tabsRow}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, activeTab === tab.key && styles.tabActive]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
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
    marginTop: AIAF_SPACING.md,
    marginBottom: AIAF_SPACING.base,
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
  tabsRow: {
    flexDirection: 'row',
    marginBottom: AIAF_SPACING.base,
    backgroundColor: AIAF_COLORS.neutral[100],
    borderRadius: AIAF_RADIUS.md,
    padding: 3,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: AIAF_RADIUS.md - 2,
  },
  tabActive: {
    backgroundColor: AIAF_COLORS.white,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '500',
    color: AIAF_COLORS.neutral[500],
  },
  tabTextActive: {
    color: AIAF_COLORS.primary[500],
    fontWeight: '600',
  },
  list: {
    paddingBottom: 100,
  },
});
