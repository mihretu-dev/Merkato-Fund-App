import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppButton, SampleDataLabel, ScreenHeader, WalletHealthIndicator } from '@/src/components/ui';
import { formatETB } from '@/src/domain/calculations/currency';
import { calculateWalletHealth, DAILY_CONTRIBUTION_ETB } from '@/src/domain/calculations/walletHealth';
import { useMemberStore } from '@/src/stores/useMemberStore';
import { fontFamilies, radii, spacing, typography, useTheme } from '@/src/theme/tokens';

export default function WalletScreen() {
  const { theme, colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const wallet = useMemberStore((state) => state.wallet);
  const profile = useMemberStore((state) => state.profile);
  const hidden = useMemberStore((state) => state.isBalanceHidden);
  const toggleHidden = useMemberStore((state) => state.toggleBalanceVisibility);
  const health = calculateWalletHealth(wallet.availableBalanceETB);
  return <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
    <ScreenHeader title="Wallet" subtitle="Balance and contribution details" />
    <ScrollView contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 24) }]} showsVerticalScrollIndicator={false}>
      <SampleDataLabel />
      <View style={styles.balanceHero}>
        <View style={styles.topRow}><Text style={styles.heroLabel}>Current balance</Text><TouchableOpacity onPress={toggleHidden} accessibilityRole="button"><Text style={styles.showAction}>{hidden ? 'Show' : 'Hide'}</Text></TouchableOpacity></View>
        <Text style={styles.heroAmount}>{hidden ? 'ETB  ••••••' : formatETB(wallet.availableBalanceETB)}</Text>
        <View style={styles.divider} />
        <View style={styles.healthRow}><WalletHealthIndicator level={health.level} /><Text style={styles.coverage}>{health.prepaidDays.toLocaleString(undefined, { maximumFractionDigits: 1 })} prepaid days</Text></View>
        <Text style={styles.eligibility}>{health.isDrawEligible ? 'Eligible for draw' : 'Draw participation paused while balance is below 500 ETB'}</Text>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Activity summary</Text>
      <View style={[styles.summaryList, { borderTopColor: theme.divider, borderBottomColor: theme.divider }]}>
        <SummaryRow label="Total contributed" value={formatETB(wallet.totalContributedETB)} theme={theme} />
        <SummaryRow label="Today’s deduction" value={formatETB(DAILY_CONTRIBUTION_ETB)} theme={theme} />
        <SummaryRow label="Contribution progress" value={`${profile.contributionProgressCount} of ${profile.contributionTargetCount} days`} theme={theme} last />
      </View>

      <AppButton title="Deposit funds" onPress={() => router.push('/deposit')} />
      <TouchableOpacity onPress={() => router.push('/deposit-history')} style={styles.historyLink} accessibilityRole="button">
        <Text style={[styles.historyText, { color: theme.textPrimary }]}>View deposit history</Text>
        <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} tintColor={theme.textPrimary} size={17} />
      </TouchableOpacity>
      <View style={[styles.note, { backgroundColor: theme.surfaceElevated }]}><Text style={[styles.noteTitle, { color: theme.textPrimary }]}>Sample wallet data</Text><Text style={[styles.noteText, { color: theme.textSecondary }]}>This balance is illustrative. The live wallet ledger and deposit processing are not connected.</Text></View>
    </ScrollView>
  </View>;
}

function SummaryRow({ label, value, theme, last = false }: { label: string; value: string; theme: ReturnType<typeof useTheme>['theme']; last?: boolean }) {
  return <View style={[styles.summaryRow, !last && { borderBottomColor: theme.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}><Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>{label}</Text><Text style={[styles.summaryValue, { color: theme.textPrimary }]}>{value}</Text></View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1 }, content: { padding: spacing.xl, gap: spacing.lg },
  balanceHero: { backgroundColor: '#0A0A0A', borderRadius: radii.lg, padding: spacing.xl, gap: spacing.sm },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, heroLabel: { color: '#D6D3D1', fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.sm }, showAction: { color: '#FACC15', fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.xs, fontWeight: '700', padding: spacing.xs },
  heroAmount: { color: '#FFFFFF', fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.display, lineHeight: 40, fontWeight: '800', fontVariant: ['tabular-nums'] }, divider: { height: 1, backgroundColor: '#404040', marginVertical: spacing.xs },
  healthRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm }, coverage: { color: '#FFFFFF', fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.sm, fontWeight: '600' }, eligibility: { color: '#D6D3D1', fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.xs, lineHeight: 18 },
  sectionTitle: { fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.md, fontWeight: '700', marginBottom: -spacing.sm }, summaryList: { borderTopWidth: 1, borderBottomWidth: 1 }, summaryRow: { minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md }, summaryLabel: { fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.sm }, summaryValue: { fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.sm, fontWeight: '700', fontVariant: ['tabular-nums'] },
  historyLink: { minHeight: 48, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, historyText: { fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.sm, fontWeight: '700' },
  note: { borderRadius: radii.md, padding: spacing.md, gap: spacing.xs }, noteTitle: { fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.xs, fontWeight: '700' }, noteText: { fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.xs, lineHeight: 18 },
});
