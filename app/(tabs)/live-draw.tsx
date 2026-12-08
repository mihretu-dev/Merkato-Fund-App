import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Switch, TouchableOpacity, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, NoticeBanner, SampleDataLabel, ScreenHeader, StatusPill } from '@/src/components/ui';
import { liveDrawService } from '@/src/services/api/liveDrawService';
import { LiveDrawSnapshot } from '@/src/services/interfaces/ILiveDrawService';
import { fontFamilies, radii, spacing, typography, useTheme } from '@/src/theme/tokens';

const empty: LiveDrawSnapshot = { connection: 'unavailable', stage: 'waiting_picker', picker: null, winner: null, isCurrentMemberPicker: false };
const stageText: Record<LiveDrawSnapshot['stage'], string> = {
  waiting_picker: 'Waiting for the Main Server to select an eligible picker.',
  picker_selected: 'The server selected a picker.', waiting_spin: 'Waiting for the selected picker to spin.',
  revealed: 'The server result has been received.', picker_disconnected: 'Picker connection lost. Waiting for server failover.',
  spin_timeout: 'The picker did not spin in time. Waiting for server failover.', selecting_replacement: 'The Main Server is selecting a replacement picker.',
};
export default function LiveDrawScreen() {
  const { theme, colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [online, setOnline] = useState(false);
  const [snapshot, setSnapshot] = useState(empty);
  const [message, setMessage] = useState('');
  useEffect(() => { let active = true; void liveDrawService.getSnapshot().then((next) => { if (active) setSnapshot(next); }); const unsubscribe = liveDrawService.subscribe(setSnapshot); return () => { active = false; unsubscribe(); }; }, []);
  const toggleOnline = async (value: boolean) => { setOnline(value); const result = await liveDrawService.setOnline(value); setMessage(result.message); };
  const spin = async () => { const result = await liveDrawService.spin(); setMessage(result.message); };
  return <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
    <ScreenHeader title="Live Draw" subtitle="Member lobby" />
    <ScrollView contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 24) }]}>
      <SampleDataLabel />
      <View style={styles.lobby}>
        <View style={styles.lobbyTop}><Text style={styles.lobbyTitle}>Live draw lobby</Text><StatusPill status="unconnected" label="Offline" size="small" /></View>
        <View style={styles.signal}><SymbolView name={{ ios: 'dot.radiowaves.left.and.right', android: 'sensors', web: 'sensors' }} tintColor="#FACC15" size={38} /></View>
        <Text style={styles.lobbyStatus}>{snapshot.picker?.displayName ?? 'Waiting for picker selection'}</Text>
        <Text style={styles.lobbySub}>{stageText[snapshot.stage]}</Text>
      </View>
      <NoticeBanner title="Live draw unavailable" message="The Main Server is not connected. Online status, picker selection and spin events are not being sent or received." />

      <View style={[styles.preferenceRow, { borderColor: theme.surfaceBorder }]}>
        <View style={styles.preferenceCopy}><Text style={[styles.preferenceTitle, { color: theme.textPrimary }]}>Availability preference</Text><Text style={[styles.preferenceHint, { color: theme.textMuted }]}>{online ? 'Online selected on this device · not sent' : 'Choose whether you want to be available'}</Text></View>
        <Switch value={online} onValueChange={toggleOnline} accessibilityLabel="Set availability preference" trackColor={{ false: theme.surfaceBorder, true: colors.accentGold }} thumbColor="#FFFFFF" />
      </View>

      <TouchableOpacity disabled={!snapshot.isCurrentMemberPicker || snapshot.connection !== 'connected'} onPress={spin} accessibilityRole="button" accessibilityState={{ disabled: !snapshot.isCurrentMemberPicker || snapshot.connection !== 'connected' }}>
        <View style={[styles.spinButton, { borderColor: colors.accentGold }]}><Text style={[styles.spinTitle, { color: theme.textPrimary }]}>Tap to Spin</Text><Text style={[styles.spinHint, { color: theme.textMuted }]}>Available only if the server selects you</Text></View>
      </TouchableOpacity>

      {snapshot.stage === 'revealed' && snapshot.winner ? <Card style={styles.result} variant="surface"><Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Draw result · server supplied</Text><Text style={[styles.body, { color: theme.textSecondary }]}>Picker: {snapshot.picker?.displayName ?? '—'} · Winner: {snapshot.winner.displayName}</Text></Card> : null}
      {['picker_disconnected', 'spin_timeout', 'selecting_replacement'].includes(snapshot.stage) ? <NoticeBanner title="Failover in progress" message={stageText[snapshot.stage]} /> : null}
      {message ? <Text style={[styles.message, { color: theme.textMuted }]}>{message}</Text> : null}
    </ScrollView>
  </View>;
}
const styles = StyleSheet.create({ screen: { flex: 1 }, content: { padding: spacing.xl, gap: spacing.lg }, lobby: { backgroundColor: '#0A0A0A', borderRadius: radii.lg, padding: spacing.xl, alignItems: 'center' }, lobbyTop: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, lobbyTitle: { color: '#FFFFFF', fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.md, fontWeight: '700' }, signal: { width: 76, height: 76, borderRadius: radii.full, borderWidth: 1, borderColor: '#44403C', alignItems: 'center', justifyContent: 'center', marginVertical: spacing.xl }, lobbyStatus: { color: '#FFFFFF', fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.md, fontWeight: '700' }, lobbySub: { color: '#D6D3D1', fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.xs, textAlign: 'center', lineHeight: 18, marginTop: spacing.xs }, preferenceRow: { minHeight: 66, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md, borderTopWidth: 1, borderBottomWidth: 1, paddingVertical: spacing.sm }, preferenceCopy: { flex: 1, gap: 3 }, preferenceTitle: { fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.sm, fontWeight: '700' }, preferenceHint: { fontFamily: fontFamilies.sans, fontSize: 11, lineHeight: 16 }, spinButton: { minHeight: 84, borderWidth: 1, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center', gap: 4, backgroundColor: '#FFFFFF' }, spinTitle: { fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.md, fontWeight: '700' }, spinHint: { fontFamily: fontFamilies.sans, fontSize: 11 }, result: { gap: spacing.sm }, sectionTitle: { fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.sm, fontWeight: '700' }, body: { fontFamily: fontFamilies.sans, fontSize: typography.fontSizes.xs, lineHeight: 18 }, message: { fontFamily: fontFamilies.sans, fontSize: 11 }, });
