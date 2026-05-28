import { AccessibilityInfo, Platform } from 'react-native';

export const accessibility = {
  announce: (message: string) => {
    if (Platform.OS !== 'web') {
      AccessibilityInfo.announceForAccessibility(message);
    }
  },
  isScreenReaderEnabled: async (): Promise<boolean> => {
    return AccessibilityInfo.isScreenReaderEnabled();
  },
};

export function addAccessibilityProps(label: string, hint?: string, role?: string) {
  return {
    accessible: true,
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityRole: (role || 'none') as any,
  };
}
