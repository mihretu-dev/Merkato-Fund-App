import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import { LocalizedTextInput as TextInput } from '@/src/i18n/LocalizedText';
/**
 * Merkato Fund — Change Password Screen
 */

import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  AppButton,
  Card,
  NoticeBanner,
  ScreenHeader,
} from '@/src/components/ui';
import { authService } from '@/src/services/api/authService';
import { fontFamilies, radii, spacing, typography, useTheme } from '@/src/theme/tokens';

export default function ChangePasswordScreen() {
  const insets = useSafeAreaInsets();
  const { theme, colors, isDark } = useTheme();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [backendMessage, setBackendMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setErrorText(null);
    setBackendMessage(null);

    if (newPassword !== confirmPassword) {
      setErrorText('New password and confirmation password do not match.');
      return;
    }

    setIsLoading(true);
    const result = await authService.changePassword(currentPassword, newPassword);
    setIsLoading(false);

    if (result.code === 'VALIDATION_ERROR') {
      setErrorText(result.message);
    } else if (!result.ok) {
      setBackendMessage(result.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScreenHeader
        title="Password"
        subtitle=""
        rightElement={
          <TouchableOpacity onPress={() => setShowPasswords((p) => !p)}>
            <Text style={[styles.toggleText, { color: isDark ? colors.secondary : colors.primary }]}>
              {showPasswords ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        }
      />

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

          {backendMessage ? (
            <NoticeBanner
              tone="warning"
              title="Backend Not Connected"
              message={backendMessage}
              style={styles.banner}
            />
          ) : null}

          <View style={styles.field}>
            <Text style={[styles.label, { color: theme.textPrimary }]}>Current Password</Text>
            <TextInput
              value={currentPassword}
              onChangeText={setCurrentPassword}
              secureTextEntry={!showPasswords}
              placeholder="Enter current password"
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
            <Text style={[styles.label, { color: theme.textPrimary }]}>New Password</Text>
            <TextInput
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry={!showPasswords}
              placeholder="Minimum 6 characters"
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
            <Text style={[styles.label, { color: theme.textPrimary }]}>Confirm New Password</Text>
            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showPasswords}
              placeholder="Re-enter new password"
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

          <AppButton title="Password" onPress={handleSubmit} loading={isLoading} />
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  toggleText: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.bold,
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
});

