import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import { LocalizedTextInput as TextInput } from '@/src/i18n/LocalizedText';
/**
 * Merkato Fund — Forgot Password Screen
 *
 * Basic recovery interface. Does not invent an operational recovery service;
 * validates input and communicates backend availability clearly.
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
import { fontFamilies, radii, spacing, typography, useTheme } from '@/src/theme/tokens';
import { authService, validateEthiopianPhone } from '@/src/services/api/authService';

export default function ForgotPasswordScreen() {
  const insets = useSafeAreaInsets();
  const { theme, colors, isDark } = useTheme();

  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneError, setPhoneError] = useState<string | undefined>();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [otpRequired,setOtpRequired]=useState(false);
  const [otpCode,setOtpCode]=useState('');
  const [newPassword,setNewPassword]=useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setStatusMessage(null);
    const err = validateEthiopianPhone(phoneNumber);
    if (err) {
      setPhoneError(err);
      return;
    }

    setPhoneError(undefined);
    setIsLoading(true);
    const result = await authService.requestPasswordReset(phoneNumber.trim());
    setIsLoading(false);
    setStatusMessage(result.message);
    if(result.ok)setOtpRequired(true);
  };

  const handleVerifyOtp = async () => {
    setStatusMessage(null);setIsLoading(true);
    const result=await authService.verifyPasswordResetOtp(phoneNumber.trim(),otpCode,newPassword);
    setIsLoading(false);setStatusMessage(result.message);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScreenHeader title="Forgot Password" subtitle="Account Recovery" />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <Card style={styles.card} variant="elevated">
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            Reset Member Password
          </Text>
          <Text style={[styles.desc, { color: theme.textSecondary }]}>
            Enter your registered phone number. When backend recovery services are live, password reset instructions or staff-assisted resets will be issued through your registered number.
          </Text>

          {statusMessage ? (
            <NoticeBanner
              tone="warning"
              title={otpRequired ? 'SMS Verification' : 'Recovery Service Unavailable'}
              message={statusMessage}
              style={styles.banner}
            />
          ) : null}

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: theme.textPrimary }]}>
              Registered Phone Number
            </Text>
            <TextInput
              value={phoneNumber}
              onChangeText={(val) => {
                setPhoneNumber(val);
                if (phoneError) setPhoneError(undefined);
              }}
              placeholder="e.g. 0912345678"
              placeholderTextColor={theme.textMuted}
              keyboardType="phone-pad"
              editable={!isLoading}
              accessibilityLabel="Registered Phone Number"
              style={[
                styles.input,
                {
                  backgroundColor: isDark ? theme.surfaceElevated : '#F7F7F5',
                  borderColor: phoneError ? colors.status.critical : theme.surfaceBorder,
                  color: theme.textPrimary,
                },
              ]}
            />
            {phoneError ? (
              <Text style={[styles.errorText, { color: colors.status.critical }]}>
                {phoneError}
              </Text>
            ) : null}
          </View>

          <AppButton
            title="Send SMS code"
            onPress={handleSubmit}
            loading={isLoading}
          />
          {otpRequired ? <View style={styles.fieldGroup}>
            <Text style={[styles.label,{color:theme.textPrimary}]}>6-digit SMS code</Text>
            <TextInput value={otpCode} onChangeText={setOtpCode} keyboardType="number-pad" maxLength={6} placeholder="Enter code" editable={!isLoading} style={[styles.input,{backgroundColor:theme.surface,borderColor:theme.surfaceBorder,color:theme.textPrimary}]}/>
            <Text style={[styles.label,{color:theme.textPrimary}]}>New password</Text>
            <TextInput value={newPassword} onChangeText={setNewPassword} secureTextEntry placeholder="Minimum 6 characters" editable={!isLoading} style={[styles.input,{backgroundColor:theme.surface,borderColor:theme.surfaceBorder,color:theme.textPrimary}]}/>
            <AppButton title="Verify code and reset password" onPress={handleVerifyOtp} loading={isLoading}/>
          </View>:null}
        </Card>

        <NoticeBanner
          tone="info"
          title="Staff Assistance"
          message="Because Merkato Fund member accounts are provisioned by staff via the Admin Dashboard, you can also visit your assigned Merkato Fund office with your ID once operations launch."
        />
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
    gap: spacing.lg,
  },
  card: {
    padding: spacing.xl,
  },
  title: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.bold,
    marginBottom: spacing.xs,
  },
  desc: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.sm,
    lineHeight: 20,
    marginBottom: spacing.lg,
  },
  banner: {
    marginBottom: spacing.md,
  },
  fieldGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.sm,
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
  errorText: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.xs,
    marginTop: 5,
  },
});

