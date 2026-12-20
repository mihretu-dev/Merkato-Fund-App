import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BrandGoldGradient } from '@/src/components/ui/BrandGoldGradient';
import { TermsDocument } from '@/src/components/legal/TermsDocument';
import { translateCopy } from '@/src/i18n/copy';
import { useLanguageStore } from '@/src/stores/useLanguageStore';
import { useTermsStore } from '@/src/stores/useTermsStore';
import { useTheme } from '@/src/theme/useTheme';
import { useRouter, type Href } from 'expo-router';
import { useAuthStore } from '@/src/stores/useAuthStore';
import { hasCompletedOnboarding } from '@/src/services/onboardingPersistence';
import { canAcceptTerms, hasAcceptedCurrentTerms, resolveEntryDestination } from '@/src/legal/terms';

export default function TermsGate() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { theme } = useTheme();
  const { language, setLanguage } = useLanguageStore();
  const { accept, acceptedVersion, saving, saveFailed } = useTermsStore();
  const [checked, setChecked] = useState(false);
  const canAccept = canAcceptTerms(checked, saving);
  useEffect(() => {
    if (!hasAcceptedCurrentTerms(acceptedVersion)) return;
    let active = true;
    void hasCompletedOnboarding().then(onboardingComplete => {
      if (active) router.replace(resolveEntryDestination({
        acceptedVersion, onboardingComplete, authenticated: useAuthStore.getState().isAuthenticated,
      }) as Href);
    });
    return () => { active = false; };
  }, [acceptedVersion, router]);
  const t = (text: string) => translateCopy(text, language);
  return <View style={[styles.page, { backgroundColor: theme.background, paddingTop: insets.top }]}>
    <View style={[styles.header, { borderColor: theme.divider }]}>
      <Text accessibilityRole="header" style={[styles.title, { color: theme.textPrimary }]}>{t('Terms & Policies')}</Text>
      <TouchableOpacity accessibilityRole="button" accessibilityLabel={t('Language')} onPress={() => setLanguage(language === 'am' ? 'en' : 'am')} style={styles.language}>
        <Text style={styles.languageText}>{language === 'am' ? 'አማ' : 'EN'}</Text>
      </TouchableOpacity>
    </View>
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}><TermsDocument /></ScrollView>
    <View style={[styles.footer, { borderColor: theme.divider, paddingBottom: Math.max(insets.bottom, 14) }]}>
      <TouchableOpacity accessibilityRole="checkbox" accessibilityState={{ checked, disabled: saving }} disabled={saving} onPress={() => setChecked(v => !v)} style={styles.checkRow}>
        <View style={[styles.check, checked && styles.checked]}><Text style={styles.checkText}>{checked ? '✓' : ''}</Text></View>
        <Text style={[styles.agree, { color: theme.textPrimary }]}>{t('I have read and agree to the Terms & Policies')}</Text>
      </TouchableOpacity>
      {saveFailed && <Text accessibilityRole="alert" style={{ color: theme.textPrimary }}>{t('Could not save your acceptance. Please try again.')}</Text>}
      <TouchableOpacity accessibilityRole="button" accessibilityState={{ disabled: !canAccept, busy: saving }} disabled={!canAccept} onPress={() => { if (canAccept) void accept(); }} style={[styles.button, !canAccept && styles.disabled]}>
        <BrandGoldGradient style={StyleSheet.absoluteFill} pointerEvents="none" />
        {saving ? <ActivityIndicator color="#0A0A0A" /> : <Text style={styles.buttonText}>{t('Accept & Continue')}</Text>}
      </TouchableOpacity>
    </View>
  </View>;
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  header: { paddingHorizontal: 20, minHeight: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1 },
  title: { fontSize: 23, fontWeight: '700', flex: 1 },
  language: { backgroundColor: '#EAB308', borderRadius: 18, paddingHorizontal: 16, paddingVertical: 9 },
  languageText: { color: '#0A0A0A', fontWeight: '700' },
  scroll: { flex: 1 },
  content: { padding: 22, paddingBottom: 28 },
  footer: { borderTopWidth: 1, paddingHorizontal: 20, paddingTop: 12, gap: 10 },
  checkRow: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12 },
  check: { width: 26, height: 26, borderRadius: 6, borderWidth: 2, borderColor: '#B98100', alignItems: 'center', justifyContent: 'center' },
  checked: { backgroundColor: '#EAB308' },
  checkText: { color: '#0A0A0A', fontWeight: '700' },
  agree: { flex: 1, fontSize: 16, fontWeight: '600' },
  button: { minHeight: 50, borderRadius: 12, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  disabled: { opacity: 0.55 },
  buttonText: { color: '#0A0A0A', fontSize: 17, fontWeight: '700' },
});
