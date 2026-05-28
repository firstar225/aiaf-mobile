import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AIAF_SPACING } from '../../constants';

interface FormStepProps {
  children: React.ReactNode;
}

export function FormStep({ children }: FormStepProps) {
  return <View style={styles.step}>{children}</View>;
}

const styles = StyleSheet.create({
  step: {
    gap: AIAF_SPACING.sm,
  },
});
