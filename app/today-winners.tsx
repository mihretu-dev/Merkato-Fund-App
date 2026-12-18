import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMemberStore } from '@/src/stores/useMemberStore';
import { useLanguageStore } from '@/src/stores/useLanguageStore';
import { translateCopy } from '@/src/i18n/copy';

export default function TodayWinnersScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const language = useLanguageStore((state) => state.language);
  const allWinners = useMemberStore((state) => state.winners);
  const winners = useMemo(() => allWinners.filter((winner) => winner.isToday), [allWinners]);

  return <View style={[styles.page, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <SymbolView name={{ ios: 'list.bullet', android: 'list', web: 'list' }} tintColor="#000000" size={23} />
        <Text style={styles.title}>All Winners Today ({winners.length})</Text>
      </View>
      <TouchableOpacity accessibilityRole="button" accessibilityLabel={translateCopy('Close winners', language)} style={styles.close} onPress={() => router.back()}>
        <SymbolView name={{ ios: 'xmark', android: 'close', web: 'close' }} tintColor="#000000" size={21} />
      </TouchableOpacity>
    </View>
    {winners.length ? <View style={styles.list}>{winners.map((winner) => <View key={winner.id} style={styles.row}><Text style={styles.name}>{winner.winnerName}</Text><Text style={styles.detail}>Ticket {winner.ticketNumber}</Text></View>)}</View> : <View style={styles.empty}>
      <SymbolView name={{ ios: 'trophy', android: 'emoji_events', web: 'emoji_events' }} tintColor="#737B87" size={52} />
      <Text style={styles.emptyTitle}>No winners for this date</Text>
      <Text style={styles.emptyCopy}>Check back later</Text>
    </View>}
  </View>;
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F7F8FA' },
  header: { height: 62, paddingHorizontal: 17, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { fontSize: 17, fontWeight: '700', color: '#000000' },
  close: { width: 42, height: 42, borderRadius: 22, backgroundColor: '#F1F2F4', alignItems: 'center', justifyContent: 'center' },
  list: { padding: 17, gap: 10 },
  row: { padding: 15, borderRadius: 12, backgroundColor: '#FFFFFF' },
  name: { fontSize: 16, fontWeight: '700', color: '#000000' },
  detail: { fontSize: 13, color: '#000000', marginTop: 4 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'flex-start', paddingTop: 90, gap: 14 },
  emptyTitle: { fontSize: 19, fontWeight: '700', color: '#000000' },
  emptyCopy: { fontSize: 15, color: '#000000' },
});
