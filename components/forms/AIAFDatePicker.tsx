import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';

interface AIAFDatePickerProps {
  label: string;
  value: Date;
  onChange: (date: Date) => void;
  minimumDate?: Date;
  error?: string;
}

export function AIAFDatePicker({ label, value, onChange, minimumDate, error }: AIAFDatePickerProps) {
  const [show, setShow] = useState(false);

  const handleChange = (_: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS === 'android') setShow(false);
    if (selectedDate) onChange(selectedDate);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={[styles.button, error && styles.buttonError]}
        onPress={() => setShow(true)}
        accessibilityLabel={`Choisir ${label}`}
        accessibilityRole="button"
      >
        <Text style={styles.dateText}>
          {value.toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </Text>
        <Text style={styles.icon}>📅</Text>
      </TouchableOpacity>
      {error && <Text style={styles.error}>{error}</Text>}
      {show && (
        <DateTimePicker
          value={value}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          minimumDate={minimumDate || new Date()}
          onChange={handleChange}
          locale="fr-FR"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: AIAF_SPACING.base },
  label: { fontSize: 14, fontWeight: '500', color: AIAF_COLORS.neutral[700], marginBottom: AIAF_SPACING.xs },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: AIAF_COLORS.neutral[300],
    borderRadius: AIAF_RADIUS.md,
    backgroundColor: AIAF_COLORS.white,
    paddingVertical: AIAF_SPACING.md - 2,
    paddingHorizontal: AIAF_SPACING.md,
  },
  buttonError: { borderColor: AIAF_COLORS.accent.red },
  dateText: { fontSize: 15, color: AIAF_COLORS.neutral[900] },
  icon: { fontSize: 18 },
  error: { fontSize: 12, color: AIAF_COLORS.accent.red, marginTop: AIAF_SPACING.xs },
});
