import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { getStatusColor, getStatusLabel } from '../../utils';

interface AIAFBadgeProps {
  status: string;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export function AIAFBadge({ status, size = 'sm', style }: AIAFBadgeProps) {
  const color = getStatusColor(status);
  const label = getStatusLabel(status);

  return (
    <View style={[styles.badge, { backgroundColor: color + '20' }, size === 'md' && styles.badgeMd, style]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.text, { color }, size === 'md' && styles.textMd]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: AIAF_SPACING.sm,
    paddingVertical: 2,
    borderRadius: AIAF_RADIUS.full,
    gap: 4,
  },
  badgeMd: {
    paddingHorizontal: AIAF_SPACING.md,
    paddingVertical: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  text: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  textMd: {
    fontSize: 13,
  },
});
