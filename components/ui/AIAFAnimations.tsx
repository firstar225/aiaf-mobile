import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSpring, Easing } from 'react-native-reanimated';
import { AIAF_COLORS, AIAF_RADIUS } from '../../constants';

interface AnimatedCounterProps {
  value: string;
  label: string;
  delay?: number;
}

function AnimatedCounter({ value, label, delay = 0 }: AnimatedCounterProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    const timer = setTimeout(() => {
      opacity.value = withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) });
      translateY.value = withSpring(0, { damping: 12, stiffness: 80 });
    }, delay);
    return () => clearTimeout(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.item, animatedStyle]}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </Animated.View>
  );
}

interface AnimatedStatsProps {
  stats: { label: string; value: string }[];
}

export function AnimatedStats({ stats }: AnimatedStatsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {stats.map((stat, index) => (
          <AnimatedCounter key={stat.label} value={stat.value} label={stat.label} delay={index * 150} />
        ))}
      </View>
    </View>
  );
}

export function FadeInView({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(30);

  useEffect(() => {
    const timer = setTimeout(() => {
      opacity.value = withTiming(1, { duration: 500, easing: Easing.out(Easing.cubic) });
      translateY.value = withSpring(0, { damping: 14 });
    }, delay);
    return () => clearTimeout(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return <Animated.View style={animatedStyle}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AIAF_COLORS.primary[500],
    borderRadius: AIAF_RADIUS.lg,
    padding: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  item: {
    width: '50%',
    alignItems: 'center',
    paddingVertical: 16,
  },
  value: {
    fontSize: 28,
    fontWeight: '800',
    color: AIAF_COLORS.white,
  },
  label: {
    fontSize: 12,
    color: AIAF_COLORS.primary[200],
    textAlign: 'center',
    marginTop: 4,
  },
});
