import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { ResponsivePopup } from '@/src/components/ui/ResponsivePopup';
import { translateCopy } from '@/src/i18n/copy';
import { useLanguageStore } from '@/src/stores/useLanguageStore';
import { useTheme } from '@/src/theme/useTheme';

const tiles = [
  ['0 ETB', 'Deposit Spent'], ['0 Days', 'Days Covered by Deposit'],
  ['0 ETB', 'Deposit Remaining'], ['0 Days', 'Days Covered by Remaining'],
] as const;

export function WinningAmountPopup({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const language = useLanguageStore(s => s.language);
  const { theme, isDark } = useTheme();
  const t = (value: string) => translateCopy(value, language);
  return <ResponsivePopup visible={visible} onClose={onClose}>{layout => <>
    <TouchableOpacity accessibilityRole="button" accessibilityLabel={t('Close winning amount details')} onPress={onClose}
      style={[styles.close, { right: layout.padding, top: 8 }]}>
      <SymbolView name={{ ios: 'xmark', android: 'close', web: 'close' }} tintColor="#FFFFFF" size={19} />
    </TouchableOpacity>
    <Text style={[styles.total, { color: theme.textPrimary, fontSize: 30 * layout.scale }]}>0 ETB</Text>
    <Text style={[styles.caption, { color: theme.textPrimary }]}>{t('Winning Amount')}</Text>
    <Text style={[styles.remaining, { color: isDark ? '#FF877D' : '#B9332A', marginTop: layout.verticalSpace }]}>0 ETB</Text>
    <Text style={[styles.caption, { color: theme.textPrimary }]}>{t('Remaining Amount')}</Text>
    <View style={{ width: '100%', gap: layout.gap, marginTop: layout.verticalSpace }}>
      {[0, 2].map(start => <View key={start} style={[styles.row, { gap: layout.gap }]}>
        {tiles.slice(start, start + 2).map(([value, label]) => <View key={label}
          style={[styles.tile, { backgroundColor: theme.surfaceElevated, padding: Math.max(10, layout.padding * 0.7), minHeight: 88 * layout.scale }]}>
          <Text style={[styles.value, { color: theme.textPrimary }]}>{t(value)}</Text>
          <Text style={[styles.label, { color: theme.textPrimary }]}>{t(label)}</Text>
        </View>)}
      </View>)}
    </View>
    <Text style={[styles.note, { color: theme.textSecondary }]}>{t('Values show zero because account data is not connected.')}</Text>
  </>}</ResponsivePopup>;
}

const styles = StyleSheet.create({
  close: { position: 'absolute', width: 36, height: 36, borderRadius: 18, backgroundColor: '#3A211D', alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  total: { fontWeight: '800' },
  caption: { fontSize: 16, fontWeight: '600', marginTop: 4, textAlign: 'center' },
  remaining: { fontSize: 25, fontWeight: '700' },
  row: { flexDirection: 'row' },
  tile: { flex: 1, borderRadius: 16, justifyContent: 'center' },
  value: { fontSize: 18, fontWeight: '700' },
  label: { fontSize: 14, marginTop: 6 },
  note: { fontSize: 13, textAlign: 'center', marginTop: 14 },
});
