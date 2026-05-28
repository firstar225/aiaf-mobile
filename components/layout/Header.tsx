import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from 'expo-router/react-navigation';
import { AIAF_COLORS, AIAF_SPACING } from '../../constants';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
  subtitle?: string;
}

export function Header({ title, showBack = true, rightAction, subtitle }: HeaderProps) {
  const navigation = useNavigation();

  return (
    <View style={styles.header}>
      <View style={styles.left}>
        {showBack && navigation.canGoBack() && (
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backIcon}>{'<'}</Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.center}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      <View style={styles.right}>
        {rightAction}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: AIAF_SPACING.base,
    paddingVertical: AIAF_SPACING.md,
    backgroundColor: AIAF_COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: AIAF_COLORS.neutral[100],
  },
  left: {
    width: 50,
  },
  center: {
    flex: 1,
    alignItems: 'center',
  },
  right: {
    width: 50,
    alignItems: 'flex-end',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: AIAF_COLORS.neutral[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 18,
    color: AIAF_COLORS.neutral[700],
    fontWeight: '600',
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: AIAF_COLORS.neutral[900],
  },
  subtitle: {
    fontSize: 12,
    color: AIAF_COLORS.neutral[400],
    marginTop: 2,
  },
});
