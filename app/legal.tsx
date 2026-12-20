import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React from 'react';
import { ScrollView, StyleSheet, Text as NativeText, TouchableOpacity, View } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';
import { TermsDocument } from '@/src/components/legal/TermsDocument';
import { useTheme } from '@/src/theme/useTheme';
import { useLanguageStore } from '@/src/stores/useLanguageStore';
import { translateCopy } from '@/src/i18n/copy';

export default function Legal() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const language = useLanguageStore((state) => state.language);
  const { doc } = useLocalSearchParams<{ doc?: string }>();
  const { theme } = useTheme();
  const isTerms = doc === 'terms';

  return <View style={[styles.page, { backgroundColor: theme.background }]}>
    <View style={[styles.header, { paddingTop: insets.top, borderBottomColor: theme.divider }]}>
      <TouchableOpacity accessibilityRole="button" accessibilityLabel={translateCopy('Back', language)} style={styles.back} onPress={() => router.back()}>
        <SymbolView name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }} tintColor={theme.textPrimary} size={22} />
      </TouchableOpacity>
      <NativeText style={[styles.title, { color: theme.textPrimary }]}>{translateCopy(isTerms ? 'Terms & Policies' : doc === 'faq' ? 'FAQ' : 'Legal', language)}</NativeText>
    </View>
    {isTerms ? <ScrollView style={styles.scroll} contentContainerStyle={styles.content}><TermsDocument /></ScrollView> : <View style={styles.empty}><Text style={styles.body}>This information is not available yet.</Text></View>}
  </View>;
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { minHeight: 104, paddingHorizontal: 21, flexDirection: 'row', alignItems: 'center', gap: 14, borderBottomWidth: 1, borderBottomColor: '#F1F1F1' },
  back: { width: 35, height: 45, justifyContent: 'center' },
  title: { fontSize: 25, fontWeight: '700', color: '#000000' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 20 },
  draft: { fontSize: 12, color: '#000000', marginBottom: 24 },
  section: { marginBottom: 28 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#000000', marginBottom: 12 },
  body: { fontSize: 15, lineHeight: 24, color: '#000000' },
  footer: { borderTopWidth: 1, borderTopColor: '#EEEEEE', paddingHorizontal: 22, paddingTop: 16 },
  checkboxRow: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  checkbox: { width: 36, height: 36, borderWidth: 1.5, borderColor: '#3A211D', borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  checkboxOn: { backgroundColor: '#EAB308', borderColor: '#EAB308' },
  agreeText: { flex: 1, fontSize: 15, color: '#000000' },
  continue: { height: 52, borderRadius: 12, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  continueDisabled: { opacity: 0.55 },
  continueText: { fontSize: 16, fontWeight: '700', color: '#000000' },
  empty: { flex: 1, padding: 22 },
});
