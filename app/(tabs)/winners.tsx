import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import { LocalizedTextInput as TextInput } from '@/src/i18n/LocalizedText';
import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SampleDataLabel, ScreenHeader } from '@/src/components/ui';
import { WinnerRecord } from '@/src/domain/types';
import { useMemberStore } from '@/src/stores/useMemberStore';
import { fontFamilies, radii, spacing, typography, useTheme } from '@/src/theme/tokens';

export default function WinnersScreen() {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const winners = useMemberStore((state) => state.winners);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<WinnerRecord | null>(null);
  const today = winners.find((winner) => winner.isToday);
  const history = useMemo(() => winners.filter((winner) => !winner.isToday).filter((winner) => [winner.winnerName, winner.ticketNumber, winner.pickerName ?? '', winner.drawDate, String(winner.cycleDayNumber)].some((value) => value.toLowerCase().includes(query.trim().toLowerCase()))), [winners, query]);
  return <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
    <ScreenHeader title="Winners" subtitle="Draw results and archive" />
    <ScrollView contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 24) }]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <SampleDataLabel />
      <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Today</Text>
      {today ? <View style={styles.todayPanel}>
        <View style={styles.trophy}><SymbolView name={{ ios: 'trophy.fill', android: 'emoji_events', web: 'emoji_events' }} tintColor="#0A0A0A" size={24} /></View>
        <Text style={styles.todayEyebrow}>SAMPLE DRAW RESULT</Text>
        <Text style={styles.todayName}>{today.winnerName}</Text>
        <Text style={styles.todayTicket}>Winning ticket · {today.ticketNumber}</Text>
        <View style={styles.todayDivider} />
        <View style={styles.todayMeta}><Text style={styles.todayMetaText}>{today.drawDate}</Text><Text style={styles.todayMetaText}>Picker · {today.pickerName ?? 'Unavailable'}</Text></View>
      </View> : <Text style={[styles.empty, { color: theme.textMuted }]}>No winner record is available.</Text>}

      <View style={styles.archiveHeading}><Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>All winners</Text><Text style={[styles.count, { color: theme.textMuted }]}>{history.length} records</Text></View>
      <View style={[styles.searchBox, { borderColor: theme.surfaceBorder, backgroundColor: theme.surface }]}>
        <SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} tintColor={theme.textMuted} size={18} />
        <TextInput value={query} onChangeText={setQuery} placeholder="Search name, ticket, picker or date" placeholderTextColor={theme.textMuted} accessibilityLabel="Search historical winners" style={[styles.search, { color: theme.textPrimary }]} />
      </View>
      <View style={[styles.archive, { borderTopColor: theme.divider, borderBottomColor: theme.divider }]}>
        {history.length ? history.map((winner) => <TouchableOpacity key={winner.id} onPress={() => setSelected(selected?.id === winner.id ? null : winner)} accessibilityRole="button" style={[styles.row, { borderBottomColor: theme.divider }]}>
          <View style={styles.rowCopy}><Text style={[styles.name, { color: theme.textPrimary }]}>{winner.winnerName}</Text><Text style={[styles.rowDetail, { color: theme.textMuted }]}>{winner.drawDate} · Cycle day {winner.cycleDayNumber}</Text><Text style={[styles.rowDetail, { color: theme.textSecondary }]}>{winner.ticketNumber}{selected?.id === winner.id ? ` · Picker ${winner.pickerName ?? 'Unavailable'}` : ''}</Text></View>
          <SymbolView name={{ ios: selected?.id === winner.id ? 'chevron.up' : 'chevron.right', android: selected?.id === winner.id ? 'expand_less' : 'chevron_right', web: selected?.id === winner.id ? 'expand_less' : 'chevron_right' }} tintColor={theme.textMuted} size={18} />
        </TouchableOpacity>) : <Text style={[styles.empty, { color: theme.textMuted }]}>{query ? 'No matching winners. Try another search.' : 'No archive records available.'}</Text>}
      </View>
      <Text style={[styles.disclaimer, { color: theme.textMuted }]}>Sample display records only. Results and payouts have not been verified.</Text>
    </ScrollView>
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1 }, content: { padding: spacing.xl, gap: spacing.md }, sectionTitle: { fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.md, fontWeight: '700' },
  todayPanel: { backgroundColor: '#0A0A0A', borderRadius: radii.lg, padding: spacing.xl, alignItems: 'center' }, trophy: { width: 48, height: 48, borderRadius: radii.full, backgroundColor: '#FACC15', alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md },
  todayEyebrow: { color: '#D6D3D1', fontFamily: fontFamilies.sans, fontSize: 10, fontWeight: '700', letterSpacing: .6 }, todayName: { color: '#FFFFFF', fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.xl, fontWeight: '800', marginTop: spacing.xs }, todayTicket: { color: '#FACC15', fontFamily: fontFamilies.mono, fontSize: typography.fontSizes.xs, marginTop: spacing.xs }, todayDivider: { height: 1, width: '100%', backgroundColor: '#404040', marginVertical: spacing.md }, todayMeta: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm }, todayMetaText: { color: '#D6D3D1', fontFamily: fontFamilies.sans, fontSize: 11 },
  archiveHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.sm }, count: { fontFamily: fontFamilies.sans, fontSize: 11 }, searchBox: { height: 48, borderWidth: 1, borderRadius: radii.md, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, gap: spacing.sm }, search: { flex: 1, height: '100%', fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.xs },
  archive: { borderTopWidth: 1, borderBottomWidth: 1 }, row: { minHeight: 72, paddingVertical: spacing.sm, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: StyleSheet.hairlineWidth }, rowCopy: { flex: 1, gap: 3 }, name: { fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.sm, fontWeight: '700' }, rowDetail: { fontFamily: fontFamilies.sans, fontSize: 11 }, empty: { fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.sm, paddingVertical: spacing.lg }, disclaimer: { fontFamily: fontFamilies.sans, fontSize: 11, lineHeight: 16 },
});
