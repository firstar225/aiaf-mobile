import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';

interface AIAFTimePickerProps {
  label: string;
  value: string;
  onChange: (time: string) => void;
  slots?: string[];
  error?: string;
}

const defaultSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

export function AIAFTimePicker({ label, value, onChange, slots = defaultSlots, error }: AIAFTimePickerProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.grid}>
        {slots.map((slot) => {
          const selected = value === slot;
          return (
            <TouchableOpacity
              key={slot}
              style={[styles.slot, selected && styles.slotSelected]}
              onPress={() => onChange(slot)}
              accessibilityLabel={`Horaire ${slot}`}
              accessibilityRole="button"
            >
              <Text style={[styles.slotText, selected && styles.slotTextSelected]}>
                {slot}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: AIAF_SPACING.base },
  label: { fontSize: 14, fontWeight: '500', color: AIAF_COLORS.neutral[700], marginBottom: AIAF_SPACING.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slot: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: AIAF_RADIUS.md,
    borderWidth: 1,
    borderColor: AIAF_COLORS.neutral[300],
  },
  slotSelected: { backgroundColor: AIAF_COLORS.primary[500], borderColor: AIAF_COLORS.primary[500] },
  slotText: { fontSize: 14, color: AIAF_COLORS.neutral[700] },
  slotTextSelected: { color: AIAF_COLORS.white, fontWeight: '600' },
  error: { fontSize: 12, color: AIAF_COLORS.accent.red, marginTop: AIAF_SPACING.xs },
});
