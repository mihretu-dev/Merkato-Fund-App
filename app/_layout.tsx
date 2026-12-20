import 'react-native-url-polyfill/auto';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from '@/components/useColorScheme';
import { useLanguageStore } from '@/src/stores/useLanguageStore';
import { useAuthStore } from '@/src/stores/useAuthStore';
import { supabase } from '@/src/services/supabase/client';
import { useTermsStore } from '@/src/stores/useTermsStore';
import { hasAcceptedCurrentTerms } from '@/src/legal/terms';
export { ErrorBoundary } from 'expo-router';
export const unstable_settings = { anchor: 'index' };
SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
  const [loaded, error] = useFonts({ SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf') });
  const [languageReady,setLanguageReady]=useState(false);
  const authReady=useAuthStore(s=>s.authReady);
  const termsReady=useTermsStore(s=>s.ready);
  useEffect(() => { if (error) throw error; }, [error]);
  useEffect(() => { void useLanguageStore.getState().hydrate().finally(() => setLanguageReady(true)); }, []);
  useEffect(() => { void useAuthStore.getState().initializeAuth(); }, []);
  useEffect(() => { void useTermsStore.getState().hydrate(); }, []);
  useEffect(() => { if (loaded && languageReady && authReady && termsReady) void SplashScreen.hideAsync(); }, [loaded, languageReady, authReady, termsReady]);
  if (!loaded || !languageReady || !authReady || !termsReady) return null;
  return <RootLayoutNav />;
}
function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const acceptedVersion = useTermsStore(s => s.acceptedVersion);
  useEffect(() => {
    const client = supabase;
    if (!client) return;
    if (AppState.currentState === 'active') void client.auth.startAutoRefresh();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void client.auth.startAutoRefresh();
      else void client.auth.stopAutoRefresh();
    });
    return () => subscription.remove();
  }, []);
  return <SafeAreaProvider><ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}><StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} /><Stack screenOptions={{ headerShown: false }}>
    <Stack.Screen name="index" /><Stack.Screen name="terms" />
    <Stack.Protected guard={hasAcceptedCurrentTerms(acceptedVersion)}>
    <Stack.Screen name="onboarding" /><Stack.Screen name="login" /><Stack.Screen name="forgot-password" /><Stack.Screen name="(tabs)" />
    <Stack.Screen name="deposit" /><Stack.Screen name="deposit-history" /><Stack.Screen name="ticket-details" />
    <Stack.Screen name="notifications" /><Stack.Screen name="today-winners" /><Stack.Screen name="drawer-registration" /><Stack.Screen name="profile-edit" />
    <Stack.Screen name="change-password" /><Stack.Screen name="legal" /><Stack.Screen name="language" />
    </Stack.Protected>
  </Stack></ThemeProvider></SafeAreaProvider>;
}


