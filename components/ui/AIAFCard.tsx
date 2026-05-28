import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS, AIAF_SHADOWS } from '../../constants';

interface AIAFCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padded?: boolean;
  elevation?: 'sm' | 'md' | 'lg';
}

export function AIAFCard({ children, style, padded = true, elevation = 'md' }: AIAFCardProps) {
  return (
    <View style={[styles.card, padded && styles.padded, AIAF_SHADOWS[elevation], style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: AIAF_COLORS.white,
    borderRadius: AIAF_RADIUS.lg,
    overflow: 'hidden',
  },
  padded: {
    padding: AIAF_SPACING.base,
  },
});
