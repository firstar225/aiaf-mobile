import React from 'react';
import { View, StyleSheet, ViewStyle, StatusBar, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AIAF_COLORS } from '../../constants';

interface ScreenWrapperProps {
  children: React.ReactNode;
  style?: ViewStyle;
  scroll?: boolean;
  noPadding?: boolean;
}

export function ScreenWrapper({ children, style, scroll = false, noPadding = false }: ScreenWrapperProps) {
  const content = (
    <SafeAreaView style={[styles.safeArea, style]} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={AIAF_COLORS.white} />
      {noPadding ? (
        children
      ) : (
        <View style={styles.container}>{children}</View>
      )}
    </SafeAreaView>
  );

  if (scroll) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <StatusBar barStyle="dark-content" backgroundColor={AIAF_COLORS.white} />
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.scrollContent, style]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AIAF_COLORS.white,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
});
