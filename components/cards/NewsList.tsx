import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

const sampleNews: NewsItem[] = [
  {
    id: '1',
    title: 'Lancement du lotissement Les Cocotiers à Grand-Bassam',
    excerpt: 'L\'AIAF annonce le lancement des ventes pour son nouveau lotissement de 200 parcelles viabilisées.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6',
    date: '15 Mai 2026',
    category: 'Projet',
  },
  {
    id: '2',
    title: 'Obtention de la certification ISO 9001:2024',
    excerpt: 'L\'AIAF est fière d\'annoncer l\'obtention de la certification ISO 9001 pour son système de management.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40',
    date: '02 Mai 2026',
    category: 'Société',
  },
  {
    id: '3',
    title: 'Nouveau partenariat avec Orange Bank CI',
    excerpt: 'Un partenariat exclusif pour faciliter le financement de vos projets immobiliers.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3',
    date: '20 Avril 2026',
    category: 'Partenariat',
  },
];

interface NewsListProps {
  onSeeAll?: () => void;
}

export function NewsList({ onSeeAll }: NewsListProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Actualités</Text>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={styles.seeAll}>Voir tout</Text>
        </TouchableOpacity>
      </View>
      {sampleNews.map((item) => (
        <TouchableOpacity key={item.id} style={styles.card} activeOpacity={0.8}>
          <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
          <View style={styles.content}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.category}</Text>
            </View>
            <Text style={styles.newsTitle} numberOfLines={2}>{item.title}</Text>
            <Text style={styles.excerpt} numberOfLines={2}>{item.excerpt}</Text>
            <Text style={styles.date}>{item.date}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 20, fontWeight: '700', color: AIAF_COLORS.neutral[900] },
  seeAll: { fontSize: 14, color: AIAF_COLORS.primary[500], fontWeight: '500' },
  card: { flexDirection: 'row', borderRadius: AIAF_RADIUS.md, overflow: 'hidden', backgroundColor: AIAF_COLORS.white, marginBottom: 12, borderWidth: 1, borderColor: AIAF_COLORS.neutral[100] },
  image: { width: 100, height: 100 },
  content: { flex: 1, padding: 12 },
  badge: { backgroundColor: AIAF_COLORS.primary[50], alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, marginBottom: 6 },
  badgeText: { fontSize: 10, fontWeight: '600', color: AIAF_COLORS.primary[600], textTransform: 'uppercase' },
  newsTitle: { fontSize: 14, fontWeight: '600', color: AIAF_COLORS.neutral[900], marginBottom: 4, lineHeight: 19 },
  excerpt: { fontSize: 12, color: AIAF_COLORS.neutral[500], lineHeight: 16, marginBottom: 4 },
  date: { fontSize: 11, color: AIAF_COLORS.neutral[400] },
});
