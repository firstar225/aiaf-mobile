import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Offer } from '../../types';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS, AIAF_SHADOWS } from '../../constants';
import { AIAFBadge } from '../ui/AIAFBadge';
import { formatFCFA, truncate } from '../../utils';

interface OfferCardProps {
  offer: Offer;
  onPress?: () => void;
  compact?: boolean;
}

export function OfferCard({ offer, onPress, compact = false }: OfferCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, AIAF_SHADOWS.sm]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: offer.images[0] }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.badgeContainer}>
          <AIAFBadge status={offer.status} />
        </View>
        {offer.isNew && (
          <View style={styles.newBadge}>
            <Text style={styles.newBadgeText}>NOUVEAU</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.type}>{offer.type}</Text>
        <Text style={styles.title} numberOfLines={1}>
          {offer.title}
        </Text>

        {!compact && (
          <Text style={styles.description} numberOfLines={2}>
            {truncate(offer.description, 80)}
          </Text>
        )}

        <View style={styles.footer}>
          <Text style={styles.price}>{formatFCFA(offer.price)}</Text>
          <Text style={styles.surface}>{offer.surface} m²</Text>
        </View>

        <Text style={styles.location}>
          {offer.location.city}, {offer.location.commune}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: AIAF_COLORS.white,
    borderRadius: AIAF_RADIUS.lg,
    overflow: 'hidden',
    marginBottom: AIAF_SPACING.base,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 180,
  },
  badgeContainer: {
    position: 'absolute',
    top: AIAF_SPACING.sm,
    right: AIAF_SPACING.sm,
  },
  newBadge: {
    position: 'absolute',
    top: AIAF_SPACING.sm,
    left: AIAF_SPACING.sm,
    backgroundColor: AIAF_COLORS.secondary[500],
    paddingHorizontal: AIAF_SPACING.sm,
    paddingVertical: 2,
    borderRadius: AIAF_RADIUS.sm,
  },
  newBadgeText: {
    color: AIAF_COLORS.white,
    fontSize: 10,
    fontWeight: '700',
  },
  content: {
    padding: AIAF_SPACING.base,
  },
  type: {
    fontSize: 11,
    fontWeight: '600',
    color: AIAF_COLORS.primary[500],
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: AIAF_COLORS.neutral[900],
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: AIAF_COLORS.neutral[500],
    lineHeight: 18,
    marginBottom: AIAF_SPACING.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: AIAF_COLORS.primary[600],
  },
  surface: {
    fontSize: 13,
    color: AIAF_COLORS.neutral[500],
  },
  location: {
    fontSize: 12,
    color: AIAF_COLORS.neutral[400],
  },
});
