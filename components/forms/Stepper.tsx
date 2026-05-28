import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;

        return (
          <React.Fragment key={step}>
            <View style={styles.stepItem}>
              <View
                style={[
                  styles.stepCircle,
                  isCompleted && styles.completed,
                  isCurrent && styles.current,
                ]}
              >
                <Text
                  style={[
                    styles.stepNumber,
                    (isCompleted || isCurrent) && styles.activeText,
                  ]}
                >
                  {isCompleted ? '✓' : index + 1}
                </Text>
              </View>
              <Text
                style={[
                  styles.stepLabel,
                  (isCompleted || isCurrent) && styles.activeLabel,
                ]}
                numberOfLines={1}
              >
                {step}
              </Text>
            </View>
            {index < steps.length - 1 && (
              <View
                style={[
                  styles.line,
                  isCompleted && styles.completedLine,
                ]}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: AIAF_SPACING.lg,
    paddingHorizontal: AIAF_SPACING.base,
  },
  stepItem: {
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: AIAF_COLORS.neutral[200],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  completed: {
    backgroundColor: AIAF_COLORS.accent.green,
  },
  current: {
    backgroundColor: AIAF_COLORS.primary[500],
  },
  stepNumber: {
    fontSize: 13,
    fontWeight: '600',
    color: AIAF_COLORS.neutral[500],
  },
  activeText: {
    color: AIAF_COLORS.white,
  },
  stepLabel: {
    fontSize: 10,
    color: AIAF_COLORS.neutral[400],
    maxWidth: 70,
    textAlign: 'center',
  },
  activeLabel: {
    color: AIAF_COLORS.neutral[700],
    fontWeight: '500',
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: AIAF_COLORS.neutral[200],
    marginHorizontal: AIAF_SPACING.sm,
    marginBottom: AIAF_SPACING.lg,
  },
  completedLine: {
    backgroundColor: AIAF_COLORS.accent.green,
  },
});
