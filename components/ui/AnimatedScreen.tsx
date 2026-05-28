import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { FadeInUp, FadeInDown, FadeInRight, FadeInLeft, SlideInRight, SlideInUp, BounceIn, ZoomIn } from 'react-native-reanimated';

type AnimationType = 'fadeInUp' | 'fadeInDown' | 'fadeInRight' | 'fadeInLeft' | 'slideInRight' | 'slideInUp' | 'bounceIn' | 'zoomIn';

interface AnimatedScreenProps {
  children: React.ReactNode;
  animation?: AnimationType;
  duration?: number;
  delay?: number;
}

const animationMap: Record<AnimationType, any> = {
  fadeInUp: FadeInUp,
  fadeInDown: FadeInDown,
  fadeInRight: FadeInRight,
  fadeInLeft: FadeInLeft,
  slideInRight: SlideInRight,
  slideInUp: SlideInUp,
  bounceIn: BounceIn,
  zoomIn: ZoomIn,
};

export function AnimatedScreen({ children, animation = 'fadeInUp', duration = 400, delay = 0 }: AnimatedScreenProps) {
  const entering = animationMap[animation]?.duration(duration).delay(delay);

  return (
    <Animated.View entering={entering} style={styles.container}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
