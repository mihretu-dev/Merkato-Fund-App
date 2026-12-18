import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';
import { BrandGoldGradient } from '@/src/components/ui/BrandGoldGradient';
import { writeLocalPreference } from '@/src/services/localPreferences';
import { useLanguageStore } from '@/src/stores/useLanguageStore';
import { translateCopy } from '@/src/i18n/copy';

const terms = [
  { title: '1. Account Use', body: 'You are responsible for keeping your account credentials private and for activity performed through your account. Contact Merkato Fund support if you believe your account has been accessed without your permission.' },
  { title: '2. Use of the Service', body: 'Use the app only for lawful purposes and provide accurate information when using its features. Do not interfere with the service or attempt to access another member’s account.' },
  { title: '3. Financial Transactions', body: 'All deposits and withdrawals are subject to verification. We reserve the right to refuse or cancel transactions that we believe may be fraudulent or illegal. Payment processing is not currently connected in this app.' },
  { title: '4. Privacy Policy', body: 'Personal information is used to provide and maintain the service. Details about collection, use, and retention must be described in the published Privacy Policy before production use.' },
  { title: '5. Limitation of Liability', body: 'To the extent permitted by applicable law, Merkato Fund is not liable for indirect, incidental, special, consequential, or punitive damages resulting from use of the service.' },
  { title: '6. Changes to Terms', body: 'These terms may be updated from time to time. The effective date and a notice of material changes should be provided when revised terms are published.' },
];

export default function Legal() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const language = useLanguageStore((state) => state.language);
  const { doc } = useLocalSearchParams<{ doc?: string }>();
  const [accepted, setAccepted] = useState(false);
  const isTerms = doc === 'terms';
  const continueWithTerms = async () => {
    if (!accepted) return;
    await writeLocalPreference('termsAccepted', 'true');
    router.back();
  };

  return <View style={styles.page}>
    <View style={[styles.header, { paddingTop: insets.top }]}>
      <TouchableOpacity accessibilityRole="button" accessibilityLabel={translateCopy('Back', language)} style={styles.back} onPress={() => router.back()}>
        <SymbolView name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }} tintColor="#000000" size={22} />
      </TouchableOpacity>
      <Text style={styles.title}>{isTerms ? 'Terms & Policies' : doc === 'faq' ? 'FAQ' : 'Legal'}</Text>
    </View>
    {isTerms ? <>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.draft}>Draft text for review before production use.</Text>
        {terms.map((section) => <View style={styles.section} key={section.title}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <Text style={styles.body}>{section.body}</Text>
        </View>)}
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) }]}>
        <TouchableOpacity accessibilityRole="checkbox" accessibilityState={{ checked: accepted }} style={styles.checkboxRow} onPress={() => setAccepted((value) => !value)}>
          <View style={[styles.checkbox, accepted && styles.checkboxOn]}>{accepted ? <SymbolView name={{ ios: 'checkmark', android: 'check', web: 'check' }} tintColor="#000000" size={17} /> : null}</View>
          <Text style={styles.agreeText}>I have read and agree to the Terms & Policies</Text>
        </TouchableOpacity>
        <TouchableOpacity accessibilityRole="button" accessibilityState={{ disabled: !accepted }} disabled={!accepted} style={[styles.continue, !accepted && styles.continueDisabled]} onPress={() => void continueWithTerms()}>
          <BrandGoldGradient style={[StyleSheet.absoluteFill, { borderRadius: 12 }]} pointerEvents="none" />
          <Text style={styles.continueText}>Accept & Continue</Text>
        </TouchableOpacity>
      </View>
    </> : <View style={styles.empty}><Text style={styles.body}>This information is not available yet.</Text></View>}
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
