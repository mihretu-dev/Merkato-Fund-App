import React from 'react';
import { Redirect, Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useTheme, fontFamilies } from '@/src/theme/tokens';
import { useAuthStore } from '@/src/stores/useAuthStore';
import { useTranslation } from '@/src/i18n/useTranslation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const { theme, colors } = useTheme();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const authReady = useAuthStore((state) => state.authReady);
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  if (!authReady) return null;
  if (!isAuthenticated) return <Redirect href="/login" />;
  const icon = (ios: string, android: string) => ({ color }: any) => <SymbolView name={{ ios, android, web: android } as any} tintColor={color ?? colors.primary} size={21} />;
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: theme.textMuted, tabBarStyle: { backgroundColor: theme.surface, borderTopColor: theme.surfaceBorder, height: 64 + insets.bottom, paddingTop: 6, paddingBottom: Math.max(7, insets.bottom), elevation: 8 }, tabBarLabelStyle: { fontFamily: fontFamilies.sans, fontSize: 10, fontWeight: '600' } }}>
    <Tabs.Screen name="index" options={{ title: t('home'), tabBarIcon: icon('house.fill', 'home') }} />
    <Tabs.Screen name="tickets" options={{ title: t('tickets'), tabBarIcon: icon('clock', 'schedule') }} />
    <Tabs.Screen name="profile" options={{ title: t('profile'), tabBarIcon: icon('person.crop.circle', 'person') }} />
    <Tabs.Screen name="wallet" options={{ href: null }} /><Tabs.Screen name="winners" options={{ href: null }} /><Tabs.Screen name="live-draw" options={{ href: null }} />
  </Tabs>;
}

