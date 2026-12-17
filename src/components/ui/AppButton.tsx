import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
/**
 * Merkato Fund — Accessible AppButton Primitive
 */

import React from 'react';
import { TouchableOpacity, ActivityIndicator, StyleSheet, ViewStyle, TextStyle, StyleProp } from 'react-native';
import { BrandGoldGradient } from './BrandGoldGradient';
import { radii, spacing, typography, layout, fontFamilies, useTheme } from '@/src/theme/tokens';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';

interface AppButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  fullWidth?: boolean;
}

export function AppButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  textStyle,
  accessibilityLabel,
  accessibilityHint,
  fullWidth = true,
}: AppButtonProps) {
  const { theme, colors, isDark } = useTheme();
  const isInteractive = !disabled && !loading;

  const dynamicVariantStyles: Record<ButtonVariant, ViewStyle> = {
    primary: {
      backgroundColor: 'transparent',
      shadowColor: colors.accentGold,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.3 : 0.16,
      shadowRadius: 6,
      elevation: 2,
    },
    secondary: {
      backgroundColor: theme.surfaceElevated,
      borderWidth: 1,
      borderColor: theme.surfaceBorder,
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      borderColor: theme.surfaceBorder,
    },
    danger: {
      backgroundColor: theme.surfaceElevated,
    },
  };

  const dynamicVariantTextStyles: Record<ButtonVariant, TextStyle> = {
    primary: {
      color: '#000000',
      fontWeight: typography.fontWeights.bold,
    },
    secondary: {
      color: theme.textPrimary,
    },
    outline: {
      color: theme.textPrimary,
      fontWeight: typography.fontWeights.semibold,
    },
    danger: {
      color: theme.textPrimary,
      fontWeight: typography.fontWeights.bold,
    },
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!isInteractive}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !isInteractive, busy: loading }}
      style={[
        styles.base,
        fullWidth && styles.fullWidth,
        dynamicVariantStyles[variant],
        disabled && styles.disabled,
        style,
      ]}
    >
      {variant === 'primary' ? (
        <BrandGoldGradient style={[StyleSheet.absoluteFill, { borderRadius: radii.md }]} pointerEvents="none" />
      ) : null}
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? '#0A0A0A' : theme.textPrimary}
        />
      ) : (
        <Text
          style={[
            styles.baseText,
            dynamicVariantTextStyles[variant],
            disabled && { color: theme.textMuted },
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 50,
    minWidth: layout.minTouchTarget,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  fullWidth: {
    width: '100%',
  },
  baseText: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.semibold,
    textAlign: 'center',
    letterSpacing: -0.2,
  },
  disabled: {
    opacity: 0.5,
  },
});

