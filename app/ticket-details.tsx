import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
/**
 * Merkato Fund — Ticket Details Screen
 */

import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card, NoticeBanner, SampleDataLabel, ScreenHeader, StatusPill } from '@/src/components/ui';
import { calculateWalletHealth } from '@/src/domain/calculations/walletHealth';
import { formatETB } from '@/src/domain/calculations/currency';
import { fontFamilies, spacing, typography, useTheme } from '@/src/theme/tokens';
import { useMemberStore } from '@/src/stores/useMemberStore';

export default function TicketDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const insets = useSafeAreaInsets();
  const { theme, colors, isDark } = useTheme();

  const tickets = useMemberStore((s) => s.tickets);
  const balance = useMemberStore((s) => s.wallet.availableBalanceETB);
  const health = calculateWalletHealth(balance);
  const ticket = tickets.find((t) => t.id === id) || tickets[0];

  return (
    <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
      <ScreenHeader title="Ticket Details" subtitle={ticket?.ticketNumber || 'Entry Record'} />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <SampleDataLabel />
        {ticket ? (
          <>
            <Card style={styles.heroCard} variant="elevated">
              <View style={styles.heroTopRow}>
                <Text style={[styles.ticketLabel, { color: theme.textMuted }]}>
                  TICKET NUMBER
                </Text>
                {health.isDrawEligible ? <StatusPill status={ticket.status} /> : <Text style={{color:theme.textPrimary,fontWeight:'700'}}>NOT ELIGIBLE — wallet below 500 ETB</Text>}
              </View>

              <Text style={[styles.ticketNumber, { color: theme.textPrimary }]}>
                {ticket.ticketNumber}
              </Text>
              <Text style={[styles.drawTitle, { color: theme.textSecondary }]}>
                {ticket.drawTitle}
              </Text>
            </Card>

            <Card style={styles.detailsCard} variant="surface">
              <View style={[styles.row, { borderBottomColor: theme.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}>
                <Text style={[styles.key, { color: theme.textMuted }]}>Draw Round</Text>
                <Text style={[styles.val, { color: theme.textPrimary }]}>{ticket.drawRoundCode}</Text>
              </View>
              <View style={[styles.row, { borderBottomColor: theme.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}>
                <Text style={[styles.key, { color: theme.textMuted }]}>Draw Schedule</Text>
                <Text style={[styles.val, { color: theme.textPrimary }]}>
                  {ticket.drawDate} at {ticket.drawTimeLabel}
                </Text>
              </View>
              <View style={[styles.row, { borderBottomColor: theme.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}>
                <Text style={[styles.key, { color: theme.textMuted }]}>Issued Date</Text>
                <Text style={[styles.val, { color: theme.textPrimary }]}>{ticket.issuedDate}</Text>
              </View>
              <View style={[styles.row, { borderBottomColor: theme.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}>
                <Text style={[styles.key, { color: theme.textMuted }]}>Entry Amount</Text>
                <Text style={[styles.val, { color: theme.textPrimary }]}>
                  {formatETB(ticket.entryAmountETB)}
                </Text>
              </View>
              <View style={styles.row}>
                <Text style={[styles.key, { color: theme.textMuted }]}>Draw Prize Pool</Text>
                <Text style={[styles.val, { color: theme.textPrimary }]}>
                  {formatETB(ticket.prizeAmountETB)}
                </Text>
              </View>
            </Card>

            {ticket.notes ? (
              <NoticeBanner tone="info" title="Ticket Status Note" message={ticket.notes} />
            ) : null}
          </>
        ) : (
          <Card style={styles.emptyCard} variant="surface">
            <Text style={[styles.emptyTitle, { color: theme.textPrimary }]}>Ticket Not Found</Text>
            <Text style={[styles.emptyDesc, { color: theme.textSecondary }]}>
              No ticket matched the selected identifier.
            </Text>
          </Card>
        )}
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
  heroCard: {
    padding: spacing.xl,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  ticketLabel: {
    fontFamily: fontFamilies.sans,
    fontSize: 11,
    fontWeight: typography.fontWeights.bold,
    letterSpacing: 0.6,
  },
  ticketNumber: {
    fontFamily: fontFamilies.mono,
    fontSize: typography.fontSizes.xl,
    fontWeight: typography.fontWeights.bold,
  },
  drawTitle: {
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
  emptyCard: {
    padding: spacing.xxxl,
    alignItems: 'center',
  },
  emptyTitle: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.bold,
  },
  emptyDesc: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.xs,
    marginTop: 4,
  },
});

