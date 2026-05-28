import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { AIAFButton } from '../ui/AIAFButton';
import { OfferFilters } from '../../types';

interface FilterPanelProps {
  visible: boolean;
  onClose: () => void;
  filters: OfferFilters;
  onApply: (filters: OfferFilters) => void;
  onReset: () => void;
}

const communes = ['Cocody', 'Plateau', 'Treichville', 'Marcory', 'Yopougon', 'Adjamé', 'Bingerville', 'Grand-Bassam'];
const types = ['terrain', 'villa', 'appartement', 'commercial', 'agricole'];

export function FilterPanel({ visible, onClose, filters, onApply, onReset }: FilterPanelProps) {
  const [typeFilter, setTypeFilter] = useState<string | undefined>(filters.type);

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.panel}>
          <View style={styles.header}>
            <Text style={styles.title}>Filtres avancés</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.label}>Type de bien</Text>
            <View style={styles.chips}>
              {types.map((t) => {
                const selected = (typeFilter ?? filters.type) === t;
                return (
                  <TouchableOpacity
                    key={t}
                    style={[styles.chip, selected && styles.chipSelected]}
                    onPress={() => setTypeFilter(t)}
                  >
                    <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{t}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.label}>Commune</Text>
            <View style={styles.chips}>
              {communes.map((c) => (
                <TouchableOpacity key={c} style={styles.chip} onPress={() => {}}>
                  <Text style={styles.chipText}>{c}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Budget (FCFA)</Text>
            <View style={styles.priceRow}>
              <Text style={styles.priceHint}>Min: 0 FCFA</Text>
              <Text style={styles.priceHint}>Max: 100 M FCFA</Text>
            </View>
            <View style={styles.sliderTrack}>
              <View style={[styles.sliderFill, { width: '30%' }]} />
            </View>

            <Text style={styles.label}>Surface (m²)</Text>
            <View style={styles.priceRow}>
              <Text style={styles.priceHint}>Min: 0 m²</Text>
              <Text style={styles.priceHint}>Max: 10 000 m²</Text>
            </View>
            <View style={styles.sliderTrack}>
              <View style={[styles.sliderFill, { width: '50%' }]} />
            </View>
          </ScrollView>

          <View style={styles.actions}>
            <AIAFButton title="Réinitialiser" onPress={onReset} variant="ghost" style={{ flex: 1 }} />
            <AIAFButton title="Appliquer" onPress={() => { onApply({ ...filters, type: typeFilter as any }); onClose(); }} style={{ flex: 1 }} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  panel: { backgroundColor: AIAF_COLORS.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: '80%' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 20, fontWeight: '700', color: AIAF_COLORS.neutral[900] },
  close: { fontSize: 22, color: AIAF_COLORS.neutral[400] },
  label: { fontSize: 14, fontWeight: '600', color: AIAF_COLORS.neutral[700], marginBottom: 8, marginTop: 16 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: AIAF_RADIUS.full, backgroundColor: AIAF_COLORS.neutral[100] },
  chipSelected: { backgroundColor: AIAF_COLORS.primary[500] },
  chipText: { fontSize: 13, color: AIAF_COLORS.neutral[600] },
  chipTextSelected: { color: AIAF_COLORS.white, fontWeight: '600' },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  priceHint: { fontSize: 12, color: AIAF_COLORS.neutral[400] },
  sliderTrack: { height: 6, backgroundColor: AIAF_COLORS.neutral[200], borderRadius: 3, overflow: 'hidden' },
  sliderFill: { height: '100%', backgroundColor: AIAF_COLORS.primary[500], borderRadius: 3 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 24, paddingTop: 16, borderTopWidth: 1, borderTopColor: AIAF_COLORS.neutral[200] },
});
