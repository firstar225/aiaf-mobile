import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS, AIAF_SHADOWS } from '../../constants';
import { API_ENDPOINTS } from '../../constants/config';
import { AIAFButton } from '../ui/AIAFButton';

export function FAB() {
  const openWhatsApp = () => {
    const url = `https://wa.me/${API_ENDPOINTS.WHATSAPP_NUMBER.replace(/\D/g, '')}`;
    Linking.openURL(url).catch(() => {
      Linking.openURL(`tel:${API_ENDPOINTS.PHONE_NUMBER}`);
    });
  };

  return (
    <TouchableOpacity
      style={styles.fab}
      onPress={openWhatsApp}
      activeOpacity={0.85}
      accessibilityLabel="Contacter un conseiller"
      accessibilityRole="button"
    >
      <Text style={styles.fabIcon}>💬</Text>
    </TouchableOpacity>
  );
}

export function ContactBanner() {
  return (
    <View style={styles.banner}>
      <View style={styles.bannerContent}>
        <Text style={styles.bannerIcon}>📞</Text>
        <View style={styles.bannerText}>
          <Text style={styles.bannerTitle}>Un conseiller vous répond</Text>
          <Text style={styles.bannerSub}>Lun-Ven 8h-18h | Sam 9h-13h</Text>
        </View>
      </View>
      <View style={styles.bannerActions}>
        <TouchableOpacity style={styles.bannerBtn} onPress={() => Linking.openURL(`tel:${API_ENDPOINTS.PHONE_NUMBER}`)}>
          <Text style={styles.bannerBtnText}>Appeler</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.bannerBtn, styles.bannerBtnWhatsApp]} onPress={() => Linking.openURL(`https://wa.me/${API_ENDPOINTS.WHATSAPP_NUMBER.replace(/\D/g, '')}`)}>
          <Text style={[styles.bannerBtnText, styles.bannerBtnWhatsAppText]}>WhatsApp</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: AIAF_COLORS.accent.green,
    alignItems: 'center',
    justifyContent: 'center',
    ...AIAF_SHADOWS.lg,
    zIndex: 999,
  },
  fabIcon: { fontSize: 28 },
  banner: {
    backgroundColor: AIAF_COLORS.neutral[50],
    borderRadius: AIAF_RADIUS.lg,
    padding: AIAF_SPACING.base,
    borderWidth: 1,
    borderColor: AIAF_COLORS.neutral[200],
  },
  bannerContent: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  bannerIcon: { fontSize: 32, marginRight: 12 },
  bannerText: { flex: 1 },
  bannerTitle: { fontSize: 15, fontWeight: '600', color: AIAF_COLORS.neutral[900] },
  bannerSub: { fontSize: 12, color: AIAF_COLORS.neutral[400], marginTop: 2 },
  bannerActions: { flexDirection: 'row', gap: 8 },
  bannerBtn: { flex: 1, paddingVertical: 10, borderRadius: AIAF_RADIUS.md, backgroundColor: AIAF_COLORS.primary[500], alignItems: 'center' },
  bannerBtnWhatsApp: { backgroundColor: AIAF_COLORS.accent.green },
  bannerBtnText: { color: AIAF_COLORS.white, fontWeight: '600', fontSize: 13 },
  bannerBtnWhatsAppText: { color: AIAF_COLORS.white },
});
