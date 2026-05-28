import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Project } from '../../types';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS, AIAF_SHADOWS } from '../../constants';
import { AIAFBadge } from '../ui/AIAFBadge';
import { formatFCFA } from '../../utils';

interface ProjectCardProps {
  project: Project;
  onPress?: () => void;
}

export function ProjectCard({ project, onPress = () => {} }: ProjectCardProps) {
  const progress = project.progressPercent;

  return (
    <TouchableOpacity
      style={[styles.card, AIAF_SHADOWS.sm]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: project.images[0] }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.badgeContainer}>
          <AIAFBadge status={project.status} />
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.category}>{project.category}</Text>
        <Text style={styles.title} numberOfLines={1}>{project.title}</Text>
        <Text style={styles.location}>{project.location}</Text>

        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Avancement</Text>
            <Text style={styles.progressPercent}>{progress}%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
        </View>

        <View style={styles.footer}>
          {project.availableUnits !== undefined && (
            <Text style={styles.units}>
              {project.availableUnits} unités disponibles
            </Text>
          )}
          <Text style={styles.price}>À partir de {formatFCFA(project.minInvestment)}</Text>
        </View>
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
    height: 160,
  },
  badgeContainer: {
    position: 'absolute',
    top: AIAF_SPACING.sm,
    right: AIAF_SPACING.sm,
  },
  content: {
    padding: AIAF_SPACING.base,
  },
  category: {
    fontSize: 11,
    fontWeight: '600',
    color: AIAF_COLORS.secondary[500],
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: AIAF_COLORS.neutral[900],
    marginBottom: 2,
  },
  location: {
    fontSize: 13,
    color: AIAF_COLORS.neutral[500],
    marginBottom: AIAF_SPACING.md,
  },
  progressSection: {
    marginBottom: AIAF_SPACING.md,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  progressLabel: {
    fontSize: 12,
    color: AIAF_COLORS.neutral[500],
  },
  progressPercent: {
    fontSize: 12,
    fontWeight: '600',
    color: AIAF_COLORS.primary[500],
  },
  progressBar: {
    height: 6,
    backgroundColor: AIAF_COLORS.neutral[200],
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: AIAF_COLORS.primary[500],
    borderRadius: 3,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  units: {
    fontSize: 12,
    color: AIAF_COLORS.neutral[500],
  },
  price: {
    fontSize: 13,
    fontWeight: '600',
    color: AIAF_COLORS.primary[600],
  },
});
