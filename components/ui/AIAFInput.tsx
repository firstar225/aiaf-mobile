import React from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';

interface AIAFInputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export function AIAFInput({
  label,
  error,
  icon,
  containerStyle,
  style,
  ...props
}: AIAFInputProps) {
  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.inputWrapper, error && styles.inputError]}>
        {icon && <View style={styles.icon}>{icon}</View>}
        <TextInput
          style={[styles.input, icon ? styles.inputWithIcon : null, style]}
          placeholderTextColor={AIAF_COLORS.neutral[400]}
          {...props}
        />
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: AIAF_SPACING.base,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: AIAF_COLORS.neutral[700],
    marginBottom: AIAF_SPACING.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: AIAF_COLORS.neutral[300],
    borderRadius: AIAF_RADIUS.md,
    backgroundColor: AIAF_COLORS.white,
  },
  inputError: {
    borderColor: AIAF_COLORS.accent.red,
  },
  icon: {
    paddingLeft: AIAF_SPACING.md,
  },
  input: {
    flex: 1,
    paddingVertical: AIAF_SPACING.md - 2,
    paddingHorizontal: AIAF_SPACING.md,
    fontSize: 15,
    color: AIAF_COLORS.neutral[900],
  },
  inputWithIcon: {
    paddingLeft: AIAF_SPACING.sm,
  },
  error: {
    fontSize: 12,
    color: AIAF_COLORS.accent.red,
    marginTop: AIAF_SPACING.xs,
  },
});
