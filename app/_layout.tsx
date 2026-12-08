import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from '@/components/useColorScheme';
import { useLanguageStore } from '@/src/stores/useLanguageStore';
export { ErrorBoundary } from 'expo-router';
export const unstable_settings = { anchor: 'index' };
SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
  const [loaded, error] = useFonts({ SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf') });
  const [languageReady,setLanguageReady]=useState(false);
  useEffect(() => { if (error) throw error; }, [error]);
  useEffect(() => { void useLanguageStore.getState().hydrate().finally(() => setLanguageReady(true)); }, []);
  useEffect(() => { if (loaded && languageReady) void SplashScreen.hideAsync(); }, [loaded, languageReady]);
  if (!loaded || !languageReady) return null;
  return <RootLayoutNav />;
}
function RootLayoutNav() {
  const colorScheme = useColorScheme();
  return <SafeAreaProvider><ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}><StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} /><Stack screenOptions={{ headerShown: false }}>
    <Stack.Screen name="index" /><Stack.Screen name="onboarding" /><Stack.Screen name="login" /><Stack.Screen name="forgot-password" /><Stack.Screen name="(tabs)" />
    <Stack.Screen name="deposit" /><Stack.Screen name="deposit-history" /><Stack.Screen name="ticket-details" />
    <Stack.Screen name="notifications" /><Stack.Screen name="drawer-registration" /><Stack.Screen name="profile-edit" />
    <Stack.Screen name="change-password" /><Stack.Screen name="legal" /><Stack.Screen name="language" />
  </Stack></ThemeProvider></SafeAreaProvider>;
}


