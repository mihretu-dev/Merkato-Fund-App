import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
/**
 * Merkato Fund — Deposit History Screen
 *
 * Displays:
 * - Transaction amount, Date, Payment provider, Status
 * - Status filtering & Empty state
 */

import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card, NoticeBanner, SampleDataLabel, ScreenHeader, StatusPill } from '@/src/components/ui';
import { DepositProvider, DepositStatus } from '@/src/domain/types';
import { formatETB } from '@/src/domain/calculations/currency';
import { fontFamilies, radii, spacing, typography, useTheme } from '@/src/theme/tokens';
import { useMemberStore } from '@/src/stores/useMemberStore';

type StatusFilter = 'all' | DepositStatus;

function providerDisplayName(provider: DepositProvider): string {
  switch (provider) {
    case 'dashen_bank':
      return 'Dashen Bank';
    case 'telebirr':
      return 'Telebirr';
    case 'cbe':
      return 'CBE';
    case 'awash_bank':
      return 'Awash Bank';
    case 'abyssinia_bank':
      return 'Bank of Abyssinia';
  }
}

export default function DepositHistoryScreen() {
  const insets = useSafeAreaInsets();
  const { theme, colors, isDark } = useTheme();

  const deposits = useMemberStore((s) => s.deposits);
  const [filter, setFilter] = useState<StatusFilter>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return deposits;
    return deposits.filter((item) => item.status === filter);
  }, [deposits, filter]);

  const filters: Array<{ id: StatusFilter; label: string }> = [
    { id: 'all', label: 'All' },
    { id: 'completed', label: 'Completed' },
    { id: 'pending_verification', label: 'Pending' },
    { id: 'failed', label: 'Failed' },
  ];

  return (
    <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
      <ScreenHeader title="Deposit History" subtitle="Sample Deposit Records" />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <SampleDataLabel />
        {/* Status Filter Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {filters.map((f) => {
            const selected = filter === f.id;
            return (
              <TouchableOpacity
                key={f.id}
                onPress={() => setFilter(f.id)}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: selected ? colors.accentGold : theme.surface,
                    borderColor: selected ? 'transparent' : theme.surfaceBorder,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    { color: selected ? '#0A0A0A' : theme.textSecondary },
                  ]}
                >
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {filtered.length > 0 ? (
          <View style={styles.list}>
            {filtered.map((item) => (
              <Card key={item.id} style={styles.recordCard} variant="surface">
                <View style={styles.recordTop}>
                  <View>
                    <Text style={[styles.amountText, { color: theme.textPrimary }]}>
                      {formatETB(item.amountETB)}
                    </Text>
                    <Text style={[styles.providerText, { color: theme.textSecondary }]}>
                      {providerDisplayName(item.provider)} • {item.reference}
                    </Text>
                  </View>
                  <StatusPill status={item.status} size="small" />
                </View>

                <View style={[styles.divider, { backgroundColor: theme.divider }]} />

                <View style={styles.recordBottom}>
                  <Text style={[styles.dateText, { color: theme.textMuted }]}>
                    {item.date} at {item.timeLabel}
                  </Text>
                  <Text style={[styles.sampleTag, { color: theme.textMuted }]}>
                    Sample record
                  </Text>
                </View>
              </Card>
            ))}
          </View>
        ) : (
          <Card style={styles.emptyCard} variant="surface">
            <Text style={styles.emptyEmoji}>🧾</Text>
            <Text style={[styles.emptyTitle, { color: theme.textPrimary }]}>
              No Deposit Records
            </Text>
            <Text style={[styles.emptyDesc, { color: theme.textSecondary }]}>
              {filter === 'all'
                ? 'Your deposit transactions will appear here once backend payment integration is active.'
                : `No deposit records match the "${filter.replace('_', ' ')}" filter.`}
            </Text>
          </Card>
        )}

        <NoticeBanner
          tone="info"
          message="These entries are sample UI records. Live transaction histories and bank verification statuses will populate from the Merkato Fund backend."
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  filterRow: {
    gap: spacing.sm,
    paddingBottom: spacing.xs,
  },
  filterChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 8,
    borderRadius: radii.full,
    borderWidth: 1,
  },
  filterText: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.bold,
  },
  list: {
    gap: spacing.md,
  },
  recordCard: {
    padding: spacing.lg,
  },
  recordTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  amountText: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.bold,
    fontVariant: ['tabular-nums'],
  },
  providerText: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.xs,
    marginTop: 3,
  },
  divider: {
    height: 1,
    marginVertical: spacing.md,
  },
  recordBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateText: {
    fontFamily: fontFamilies.sans,
    fontSize: 12,
  },
  sampleTag: {
    fontFamily: fontFamilies.sans,
    fontSize: 11,
  },
  emptyCard: {
    padding: spacing.xxxl,
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 34,
    marginBottom: spacing.sm,
  },
  emptyTitle: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.bold,
    marginBottom: 4,
  },
  emptyDesc: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.xs,
    textAlign: 'center',
    lineHeight: 18,
  },
});

