/**
 * Theme utility functions for easy access to theme values
 * Use these helpers to create consistent styles across the app
 */

import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius, Shadows, Fonts } from '../../constants/theme';

/**
 * Get text style with theme typography
 */
export const getTextStyle = (
  variant:
    | keyof typeof Typography.body
    | keyof typeof Typography.display
    | keyof typeof Typography.heading
): TextStyle => {
  if (variant in Typography.heading) {
    return Typography.heading[variant as keyof typeof Typography.heading];
  }
  if (variant in Typography.display) {
    return Typography.display[variant as keyof typeof Typography.display];
  }
  return Typography.body[variant as keyof typeof Typography.body];
};

/**
 * Create a glass card style (matching park14thmk's glass-card class)
 */
export const glassCardStyle: ViewStyle = {
  backgroundColor: Colors.bg.glass,
  borderRadius: BorderRadius['2xl'],
  borderWidth: 1,
  borderColor: Colors.borderColor.goldMuted,
  ...Shadows.card,
};

/**
 * Create a gold button style
 */
export const goldButtonStyle: ViewStyle = {
  backgroundColor: Colors.primary,
  borderRadius: BorderRadius.full,
  paddingVertical: Spacing.md,
  paddingHorizontal: Spacing.lg,
  ...Shadows.button,
};

/**
 * Create a gold text style
 */
export const goldTextStyle: TextStyle = {
  color: Colors.gold,
  fontFamily: Fonts.display,
};

/**
 * Common style presets
 */
export const CommonStyles = StyleSheet.create({
  // Text styles
  displayText: {
    ...Typography.display.md,
    color: Colors.foreground,
  },
  bodyText: {
    ...Typography.body.md,
    color: Colors.foreground,
  },
  mutedText: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
  },
  goldText: {
    ...Typography.body.md,
    color: Colors.gold,
  },

  // Container styles
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius['2xl'],
    padding: Spacing.md,
    ...Shadows.card,
  },

  // Button styles
  primaryButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.button,
  },
  primaryButtonText: {
    ...Typography.body.lg,
    color: Colors.primaryForeground,
    fontWeight: '600',
  },

  secondaryButton: {
    backgroundColor: Colors.secondary,
    borderRadius: BorderRadius.full,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  secondaryButtonText: {
    ...Typography.body.lg,
    color: Colors.secondaryForeground,
    fontWeight: '600',
  },

  // Input styles
  input: {
    backgroundColor: Colors.input,
    borderRadius: BorderRadius['2xl'],
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    ...Typography.body.md,
    color: Colors.foreground,
  },

  // Spacing utilities
  spacing: {
    xs: Spacing.xs,
    sm: Spacing.sm,
    md: Spacing.md,
    lg: Spacing.lg,
    xl: Spacing.xl,
    xxl: Spacing.xxl,
  },
});

/**
 * Export theme for direct access
 */
export { Colors, Typography, Spacing, BorderRadius, Shadows, Fonts } from '../../constants/theme';
export { Gradients } from '../../constants/theme';
