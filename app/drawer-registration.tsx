import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
/**
 * Merkato Fund — Drawer Registration Screen
 *
 * Simple, clear status interface displaying the member's drawer registration
 * record, prepared for future Admin Dashboard / backend synchronization.
 */

import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Card,
  NoticeBanner,
  ScreenHeader,
  StatusPill,
  SampleDataLabel,
} from '@/src/components/ui';
import { fontFamilies, spacing, typography, useTheme } from '@/src/theme/tokens';
import { useMemberStore } from '@/src/stores/useMemberStore';

export default function DrawerRegistrationScreen() {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();

  const drawer = useMemberStore((s) => s.drawerRegistration);
  const profile = useMemberStore((s) => s.profile);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
      <ScreenHeader
        title="Drawer Registration"
        subtitle="Member Group & Cycle Status"
      />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <SampleDataLabel />
        <Card style={styles.statusCard} variant="elevated">
          <View style={styles.statusHeader}>
            <Text style={[styles.cardLabel, { color: theme.textMuted }]}>
              CURRENT STATUS
            </Text>
            <StatusPill status={drawer.status} />
          </View>

          <Text style={[styles.groupTitle, { color: theme.textPrimary }]}>
            {drawer.drawerGroupName}
          </Text>
          <Text style={[styles.cycleSub, { color: theme.textSecondary }]}>
            {drawer.cycleLabel}
          </Text>
        </Card>

        <Card style={styles.detailsCard} variant="surface">
          <View style={[styles.row, { borderBottomColor: theme.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}>
            <Text style={[styles.key, { color: theme.textMuted }]}>Member Name</Text>
            <Text style={[styles.val, { color: theme.textPrimary }]}>{profile.fullName}</Text>
          </View>
          <View style={[styles.row, { borderBottomColor: theme.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}>
            <Text style={[styles.key, { color: theme.textMuted }]}>Member Code</Text>
            <Text style={[styles.val, { color: theme.textPrimary }]}>{profile.memberCode}</Text>
          </View>
          <View style={[styles.row, { borderBottomColor: theme.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}>
            <Text style={[styles.key, { color: theme.textMuted }]}>Assigned Seat</Text>
            <Text style={[styles.val, { color: theme.textPrimary }]}>{drawer.seatNumber}</Text>
          </View>
          <View style={[styles.row, { borderBottomColor: theme.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}>
            <Text style={[styles.key, { color: theme.textMuted }]}>Registration Date</Text>
            <Text style={[styles.val, { color: theme.textPrimary }]}>{drawer.registeredDate}</Text>
          </View>
          <View style={styles.row}>
            <Text style={[styles.key, { color: theme.textMuted }]}>Assigned Branch</Text>
            <Text style={[styles.val, { color: theme.textPrimary }]}>{drawer.assignedBranch}</Text>
          </View>
        </Card>

        <NoticeBanner
          tone="info"
          title="Backend Synchronization Pending"
          message={drawer.statusSummary}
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
  statusCard: {
    padding: spacing.xl,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  cardLabel: {
    fontFamily: fontFamilies.sans,
    fontSize: 11,
    fontWeight: typography.fontWeights.bold,
    letterSpacing: 0.6,
  },
  groupTitle: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.bold,
  },
  cycleSub: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.sm,
    marginTop: 4,
  },
  detailsCard: {
    paddingVertical: 0,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  key: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.xs,
  },
  val: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.semibold,
  },
});

