import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React from 'react';
import { StyleSheet } from 'react-native';
import { fontFamilies, radii, spacing } from '@/src/theme/tokens';
export function SampleDataLabel() {
  return <Text accessibilityLabel="Sample data, not live account information" style={styles.tag}>SAMPLE DATA</Text>;
}
const styles = StyleSheet.create({ tag: { alignSelf: 'flex-start', borderRadius: radii.xs, backgroundColor: '#F5F5F4', color: '#44403C', fontFamily: fontFamilies.sans, fontSize: 10, fontWeight: '700', letterSpacing: 0.55, paddingHorizontal: spacing.sm, paddingVertical: 4 } });
