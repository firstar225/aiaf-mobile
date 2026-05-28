import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { Link } from 'expo-router';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { OfferCard } from '../../components/cards/OfferCard';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { Offer } from '../../types';
import { formatFCFA } from '../../utils';

const sampleOffers: Offer[] = [
  {
    id: '1', title: 'Terrain résidentiel – Angré', type: 'terrain', status: 'disponible', price: 15000000, surface: 300,
    location: { city: 'Abidjan', commune: 'Cocody', quartier: 'Angré', coordinates: { lat: 5.35, lng: -3.98 } },
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef'], description: 'Magnifique terrain viabilisé dans le quartier résidentiel d\'Angré. Proche de toutes les commodités.', features: ['Titre foncier', 'Viabilisé', 'Clôturé'], documents: [], isNew: true, isFeatured: true, createdAt: {} as any, updatedAt: {} as any,
  },
  {
    id: '2', title: 'Villa moderne – Riviera 3', type: 'villa', status: 'disponible', price: 65000000, surface: 450,
    location: { city: 'Abidjan', commune: 'Cocody', quartier: 'Riviera 3', coordinates: { lat: 5.34, lng: -3.97 } },
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9'], description: 'Superbe villa avec piscine, jardin tropical et finitions haut de gamme.', features: ['Titre foncier', 'Piscine', 'Jardin', 'Garage'], documents: [], isNew: false, isFeatured: true, createdAt: {} as any, updatedAt: {} as any,
  },
  {
    id: '3', title: 'Appartement 3 pièces – Plateau', type: 'appartement', status: 'reserve', price: 35000000, surface: 120,
    location: { city: 'Abidjan', commune: 'Plateau', quartier: 'Centre-ville', coordinates: { lat: 5.32, lng: -4.02 } },
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267'], description: 'Appartement lumineux au cœur du Plateau. Vue imprenable sur la lagune.', features: ['Vue lagune', 'Climatisation', 'Parking'], documents: [], isNew: false, isFeatured: false, createdAt: {} as any, updatedAt: {} as any,
  },
  {
    id: '4', title: 'Terrain agricole – Dabou', type: 'agricole', status: 'disponible', price: 8000000, surface: 5000,
    location: { city: 'Dabou', commune: 'Dabou', quartier: 'Zone rurale', coordinates: { lat: 5.32, lng: -4.38 } },
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef'], description: 'Terrain agricole fertile avec accès à l\'eau. Idéal pour plantations.', features: ['Accès eau', 'Route bitumée'], documents: [], isNew: true, isFeatured: false, createdAt: {} as any, updatedAt: {} as any,
  },
  {
    id: '5', title: 'Local commercial – Treichville', type: 'commercial', status: 'disponible', price: 25000000, surface: 80,
    location: { city: 'Abidjan', commune: 'Treichville', quartier: 'Zone industrielle', coordinates: { lat: 5.30, lng: -4.01 } },
    images: ['https://images.unsplash.com/photo-1504384308090-c894fdcc538d'], description: 'Local commercial en plein centre de Treichville. Fort passage.', features: ['Vitrine', 'Climatisation', 'Sanitaires'], documents: [], isNew: false, isFeatured: true, createdAt: {} as any, updatedAt: {} as any,
  },
];

const filterTypes = ['terrain', 'villa', 'appartement', 'commercial', 'agricole'];
const filterTabs = ['Tout', 'Terrain', 'Villa', 'Appartement', 'Commercial', 'Agricole'];

export default function OffersScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000000]);

  const filtered = sampleOffers.filter((o) => {
    if (selectedType && o.type !== selectedType) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!o.title.toLowerCase().includes(q) && !o.location.quartier.toLowerCase().includes(q) && !o.location.commune.toLowerCase().includes(q)) return false;
    }
    if (o.price < priceRange[0] || o.price > priceRange[1]) return false;
    return true;
  });

  const renderItem = ({ item }: { item: Offer }) => (
    <Link href={`/offres/${item.id}`} asChild>
      <TouchableOpacity>
        <OfferCard offer={item} compact={viewMode === 'grid'} />
      </TouchableOpacity>
    </Link>
  );

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.title}>Offres</Text>
        <Text style={styles.subtitle}>{filtered.length} offres disponibles</Text>
      </View>

      <View style={styles.searchBar}>
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher une offre..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={AIAF_COLORS.neutral[400]}
        />
      </View>

      <FlatList
        horizontal
        data={filterTabs}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={[styles.filterTab, (index === 0 && !selectedType) || selectedType === filterTypes[index - 1] ? styles.filterTabActive : null]}
            onPress={() => setSelectedType(index === 0 ? null : filterTypes[index - 1])}
          >
            <Text style={[styles.filterTabText, (index === 0 && !selectedType) || selectedType === filterTypes[index - 1] ? styles.filterTabTextActive : null]}>
              {item}
            </Text>
          </TouchableOpacity>
        )}
        keyExtractor={(_, i) => String(i)}
        showsHorizontalScrollIndicator={false}
        style={styles.filterTabs}
        contentContainerStyle={{ gap: 8 }}
      />

      <View style={styles.viewToggle}>
        <Text style={styles.resultCount}>{filtered.length} résultats</Text>
        <TouchableOpacity onPress={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}>
          <Text style={styles.toggleIcon}>{viewMode === 'list' ? '⊞' : '☰'}</Text>
        </TouchableOpacity>
      </View>

      {showFilters && (
        <View style={styles.filterPanel}>
          <Text style={styles.filterLabel}>Budget max: {formatFCFA(priceRange[1])}</Text>
          <View style={styles.sliderRow}>
            <TouchableOpacity style={styles.sliderBtn} onPress={() => setPriceRange([priceRange[0], Math.max(priceRange[1] - 5000000, 0)])}>-</TouchableOpacity>
            <Text style={styles.sliderValue}>{formatFCFA(priceRange[1])}</Text>
            <TouchableOpacity style={styles.sliderBtn} onPress={() => setPriceRange([priceRange[0], priceRange[1] + 5000000])}>+</TouchableOpacity>
          </View>
          <TouchableOpacity onPress={() => { setPriceRange([0, 100000000]); setSelectedType(null); }}>
            <Text style={styles.resetFilters}>Réinitialiser les filtres</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={filtered}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        numColumns={viewMode === 'grid' ? 2 : 1}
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
  searchBar: {
    marginBottom: AIAF_SPACING.md,
  },
  searchInput: {
    backgroundColor: AIAF_COLORS.neutral[100],
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: AIAF_RADIUS.md,
    fontSize: 14,
    color: AIAF_COLORS.neutral[900],
  },
  filterTabs: {
    marginBottom: AIAF_SPACING.md,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: AIAF_RADIUS.full,
    backgroundColor: AIAF_COLORS.neutral[100],
  },
  filterTabActive: {
    backgroundColor: AIAF_COLORS.primary[500],
  },
  filterTabText: {
    fontSize: 13,
    color: AIAF_COLORS.neutral[600],
    fontWeight: '500',
  },
  filterTabTextActive: {
    color: AIAF_COLORS.white,
  },
  viewToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: AIAF_SPACING.md,
  },
  resultCount: {
    fontSize: 13,
    color: AIAF_COLORS.neutral[500],
  },
  toggleIcon: {
    fontSize: 22,
    color: AIAF_COLORS.neutral[600],
  },
  filterPanel: {
    backgroundColor: AIAF_COLORS.neutral[50],
    padding: AIAF_SPACING.base,
    borderRadius: AIAF_RADIUS.md,
    marginBottom: AIAF_SPACING.md,
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: AIAF_COLORS.neutral[700],
    marginBottom: 8,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 8,
  },
  sliderBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: AIAF_COLORS.primary[100],
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: AIAF_COLORS.primary[500],
  },
  sliderValue: {
    fontSize: 15,
    fontWeight: '600',
    color: AIAF_COLORS.neutral[900],
  },
  resetFilters: {
    fontSize: 13,
    color: AIAF_COLORS.accent.red,
    textAlign: 'center',
    marginTop: 8,
  },
  list: {
    paddingBottom: 100,
  },
});
