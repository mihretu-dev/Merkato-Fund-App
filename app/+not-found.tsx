import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import { Link, Stack } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { fontFamilies, spacing, typography, useTheme } from '@/src/theme/tokens';

export default function NotFoundScreen() {
  const { theme, colors, isDark } = useTheme();

  return (
    <>
      <Stack.Screen options={{ title: 'Not Found' }} />
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          This screen does not exist.
        </Text>
        <Link href="/login" style={styles.link}>
          <Text style={[styles.linkText, { color: isDark ? colors.secondary : colors.primary }]}>
            Return to Login
          </Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  title: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.bold,
  },
  link: {
    marginTop: spacing.lg,
    paddingVertical: spacing.md,
  },
  linkText: {
    fontFamily: fontFamilies.sans,
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.bold,
  },
});

