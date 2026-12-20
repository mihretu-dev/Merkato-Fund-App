import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { termsContent } from '@/src/legal/terms';
import { useLanguageStore } from '@/src/stores/useLanguageStore';
import { useTheme } from '@/src/theme/useTheme';

export function TermsDocument() {
  const language = useLanguageStore(s => s.language);
  const { theme } = useTheme();
  const content = termsContent[language === 'am' ? 'am' : 'en'];
  return <View style={styles.document}>
    <Text accessibilityRole="header" style={[styles.title, { color: theme.textPrimary }]}>{content.title}</Text>
    <Text style={[styles.body, { color: theme.textPrimary }]}>{content.introduction}</Text>
    {content.sections.map(section => <View key={section.title} style={styles.section}>
      <Text accessibilityRole="header" style={[styles.heading, { color: theme.textPrimary }]}>{section.title}</Text>
      <Text style={[styles.body, { color: theme.textPrimary }]}>{section.body}</Text>
    </View>)}
  </View>;
}

const styles = StyleSheet.create({
  document: { gap: 18 },
  title: { fontSize: 25, fontWeight: '700' },
  heading: { fontSize: 19, fontWeight: '700', marginBottom: 8 },
  body: { fontSize: 16, lineHeight: 25 },
  section: { marginBottom: 5 },
});
