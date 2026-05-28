import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING } from '../../constants';

interface AIAFDividerProps {
  color?: string;
  thickness?: number;
  marginVertical?: number;
}

export function AIAFDivider({ color = AIAF_COLORS.neutral[200], thickness = 1, marginVertical = AIAF_SPACING.base }: AIAFDividerProps) {
  return <View style={[styles.divider, { backgroundColor: color, height: thickness, marginVertical }]} />;
}

const styles = StyleSheet.create({
  divider: {
    width: '100%',
  },
});
