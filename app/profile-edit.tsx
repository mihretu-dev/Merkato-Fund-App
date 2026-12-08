import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import { LocalizedTextInput as TextInput } from '@/src/i18n/LocalizedText';
/**
 * Merkato Fund — Edit Profile Screen
 */

import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  AppButton,
  Card,
  NoticeBanner,
  ScreenHeader,
} from '@/src/components/ui';
import { memberService } from '@/src/services/api/memberService';
import { fontFamilies, radii, spacing, typography, useTheme } from '@/src/theme/tokens';
import { useMemberStore } from '@/src/stores/useMemberStore';

export default function EditProfileScreen() {
  const insets = useSafeAreaInsets();
  const { theme, colors, isDark } = useTheme();
  const profile = useMemberStore((s) => s.profile);

  const [fullName, setFullName] = useState(profile.fullName);
  const [city, setCity] = useState(profile.city);
  const [email, setEmail] = useState(profile.email ?? '');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setStatusMessage(null);
    setErrorText(null);

    setIsSaving(true);
    const result = await memberService.updateProfile({
      fullName,
      city,
    });
    setIsSaving(false);

    if (result.code === 'VALIDATION_ERROR') {
      setErrorText(result.message);
    } else if (!result.ok) {
      setStatusMessage(result.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScreenHeader title="Profile View" subtitle="Member Details" />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <Card style={styles.card} variant="surface">
          {errorText ? (
            <NoticeBanner tone="error" message={errorText} style={styles.banner} />
          ) : null}

          {statusMessage ? (
            <NoticeBanner
              tone="warning"
              title="Backend Not Connected"
              message={statusMessage}
              style={styles.banner}
            />
          ) : null}

          <View style={styles.field}>
            <Text style={[styles.label, { color: theme.textPrimary }]}>Full Name</Text>
            <TextInput
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter full name"
              placeholderTextColor={theme.textMuted}
              style={[
                styles.input,
                {
                  backgroundColor: isDark ? theme.surfaceElevated : '#F7F7F5',
                  borderColor: theme.surfaceBorder,
                  color: theme.textPrimary,
                },
              ]}
            />
          </View>

          <View style={styles.field}>
            <Text style={[styles.label, { color: theme.textPrimary }]}>Phone Number</Text>
            <View style={[styles.readonlyBox,{backgroundColor:theme.surfaceElevated,borderColor:theme.surfaceBorder}]}><Text style={[styles.readonlyText,{color:colors.status.neutral}]}>{profile.phoneNumber}</Text></View>
          </View>

          <View style={styles.field}>
            <Text style={[styles.label, { color: theme.textPrimary }]}>Email</Text>
            <TextInput value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" style={[styles.input,{backgroundColor:isDark?theme.surfaceElevated:'#FBF7F0',borderColor:theme.surfaceBorder,color:theme.textPrimary}]} />
          </View>

          <View style={styles.field}>
            <Text style={[styles.label, { color: theme.textPrimary }]}>Address</Text>
            <TextInput
              value={city}
              onChangeText={setCity}
              placeholder="Enter city or subcity"
              placeholderTextColor={theme.textMuted}
              style={[
                styles.input,
                {
                  backgroundColor: isDark ? theme.surfaceElevated : '#F7F7F5',
                  borderColor: theme.surfaceBorder,
                  color: theme.textPrimary,
                },
              ]}
            />
          </View>

          <AppButton title="Save" onPress={handleSave} loading={isSaving} />
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
  },
  card: {
    padding: spacing.xl,
  },
  banner: {
    marginBottom: spacing.md,
  },
  field: {
    marginBottom: spacing.md,
  },
  label: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.semibold,
    marginBottom: 6,
  },
  input: {
    height: 48,
    borderRadius: radii.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.md,
  },
  readonlyBox: {
    height: 48,
    borderRadius: radii.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
  },
  readonlyText: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.sm,
  },
});


