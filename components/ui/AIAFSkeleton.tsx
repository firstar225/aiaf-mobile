import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { AIAF_COLORS, AIAF_RADIUS } from '../../constants';

interface AIAFSkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function AIAFSkeleton({ width = '100%', height = 16, borderRadius = AIAF_RADIUS.sm, style }: AIAFSkeletonProps) {
  return (
    <View
      style={[
        styles.skeleton,
        { width: width as any, height, borderRadius },
        style,
      ]}
    />
  );
}

export function OfferCardSkeleton() {
  return (
    <View style={styles.cardSkeleton}>
      <AIAFSkeleton height={180} borderRadius={12} />
      <View style={styles.cardContent}>
        <AIAFSkeleton width="60%" height={14} />
        <View style={styles.row}>
          <AIAFSkeleton width="40%" height={20} />
          <AIAFSkeleton width={60} height={14} />
        </View>
        <AIAFSkeleton width="80%" height={12} />
        <AIAFSkeleton width="50%" height={12} />
      </View>
    </View>
  );
}

export function ListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <View style={styles.listSkeleton}>
      {Array.from({ length: count }).map((_, i) => (
        <OfferCardSkeleton key={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: AIAF_COLORS.neutral[200],
    opacity: 0.7,
  },
  cardSkeleton: {
    marginBottom: 16,
    backgroundColor: AIAF_COLORS.white,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cardContent: {
    padding: 16,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listSkeleton: {
    padding: 16,
    gap: 16,
  },
});
