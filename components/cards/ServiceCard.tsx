import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Service, SERVICE_CATEGORIES } from '../../types';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';

interface ServiceCardProps {
  service: Service;
  onPress: () => void;
}

export function ServiceCard({ service, onPress }: ServiceCardProps) {
  const category = SERVICE_CATEGORIES[service.category];

  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: category?.color || AIAF_COLORS.primary[500] }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: (category?.color || AIAF_COLORS.primary[500]) + '15' }]}>
          <Text style={[styles.iconText, { color: category?.color || AIAF_COLORS.primary[500] }]}>
            {service.title.charAt(0)}
          </Text>
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>{service.title}</Text>
          <Text style={styles.category}>{category?.label}</Text>
        </View>
      </View>
      <Text style={styles.description} numberOfLines={2}>
        {service.shortDescription}
      </Text>
      {service.price && (
        <Text style={styles.price}>{service.price}</Text>
      )}
      {service.isQuoteRequired && (
        <Text style={styles.quote}>Sur devis</Text>
      )}
    </TouchableOpacity>
  );
}

export function ServiceGridCard({ service, onPress }: ServiceCardProps) {
  const category = SERVICE_CATEGORIES[service.category];
  const color = category?.color || AIAF_COLORS.primary[500];

  return (
    <TouchableOpacity
      style={[styles.gridCard, { backgroundColor: color + '08' }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.gridIcon, { backgroundColor: color + '20' }]}>
        <Text style={[styles.gridIconText, { color }]}>{service.title.charAt(0)}</Text>
      </View>
      <Text style={styles.gridTitle} numberOfLines={2}>{service.title}</Text>
      <Text style={styles.gridCount}>{service.subServices.length} services</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: AIAF_COLORS.white,
    borderRadius: AIAF_RADIUS.md,
    padding: AIAF_SPACING.base,
    borderLeftWidth: 3,
    marginBottom: AIAF_SPACING.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: AIAF_SPACING.sm,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: AIAF_SPACING.md,
  },
  iconText: {
    fontSize: 18,
    fontWeight: '700',
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: AIAF_COLORS.neutral[900],
  },
  category: {
    fontSize: 11,
    color: AIAF_COLORS.neutral[400],
    textTransform: 'uppercase',
  },
  description: {
    fontSize: 13,
    color: AIAF_COLORS.neutral[600],
    lineHeight: 18,
    marginBottom: AIAF_SPACING.sm,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: AIAF_COLORS.primary[600],
  },
  quote: {
    fontSize: 13,
    color: AIAF_COLORS.secondary[500],
    fontStyle: 'italic',
  },
  gridCard: {
    width: '47%',
    borderRadius: AIAF_RADIUS.lg,
    padding: AIAF_SPACING.base,
    marginBottom: AIAF_SPACING.md,
    alignItems: 'center',
  },
  gridIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: AIAF_SPACING.md,
  },
  gridIconText: {
    fontSize: 22,
    fontWeight: '700',
  },
  gridTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: AIAF_COLORS.neutral[900],
    textAlign: 'center',
    marginBottom: 4,
  },
  gridCount: {
    fontSize: 11,
    color: AIAF_COLORS.neutral[400],
  },
});
