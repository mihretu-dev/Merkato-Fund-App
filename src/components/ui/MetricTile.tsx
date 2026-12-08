import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
/**
 * Merkato Fund — Theme-Aware MetricTile Primitive
 */

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { radii, spacing, typography, fontFamilies, useTheme } from '@/src/theme/tokens';
import { StatusPill, PillStatus } from './StatusPill';

interface MetricTileProps {
  label: string;
  value: string;
  subtitle?: string;
  statusLabel?: string;
  statusType?: PillStatus;
  style?: ViewStyle;
  highlight?: boolean;
}

export function MetricTile({
  label,
  value,
  subtitle,
  statusLabel,
  statusType = 'active',
  style,
  highlight = false,
}: MetricTileProps) {
  const { theme, isDark } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.surface,
          borderColor: highlight ? theme.secondary : theme.surfaceBorder,
        },
        highlight && {
          backgroundColor: theme.surfaceElevated,
        },
        style,
      ]}
      accessibilityRole="summary"
      accessibilityLabel={`${label}: ${value}${subtitle ? `, ${subtitle}` : ''}`}
    >
      <View style={styles.topRow}>
        <Text style={[styles.label, { color: theme.textSecondary }]} numberOfLines={1}>
          {label.toUpperCase()}
        </Text>
        {statusLabel && <StatusPill status={statusType} label={statusLabel} size="small" />}
      </View>

      <Text
        style={[
          styles.value,
          { color: highlight ? theme.primary : theme.textPrimary },
        ]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.75}
      >
        {value}
      </Text>

      {subtitle && (
        <Text style={[styles.subtitle, { color: theme.textMuted }]} numberOfLines={1}>
          {subtitle}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radii.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    flex: 1,
    minWidth: 0,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
    gap: 4,
  },
  label: {
    fontFamily: fontFamilies.sans,
    fontSize: 11,
    fontWeight: typography.fontWeights.semibold,
    letterSpacing: 0.4,
    flexShrink: 1,
  },
  value: {
    fontFamily: fontFamilies.sans,
    fontVariant: ['tabular-nums'],
    fontSize: 18,
    lineHeight: 24,
    fontWeight: typography.fontWeights.bold,
    marginBottom: 2,
  },
  subtitle: {
    fontFamily: fontFamilies.sans,
    fontSize: 12,
    lineHeight: 16,
  },
});

