import { Platform } from 'react-native';

const key = 'merkato_onboarding_complete';
const fileName = 'merkato-onboarding-complete.txt';
export async function hasCompletedOnboarding(): Promise<boolean> {
  try {
    if (Platform.OS === 'web') return typeof localStorage !== 'undefined' && localStorage.getItem(key) === 'true';
    const fs = await import('expo-file-system/legacy');
    if (!fs.documentDirectory) return false;
    return (await fs.getInfoAsync(fs.documentDirectory + fileName)).exists;
  } catch { return false; }
}
export async function markOnboardingComplete(): Promise<void> {
  try {
    if (Platform.OS === 'web') { if (typeof localStorage !== 'undefined') localStorage.setItem(key, 'true'); return; }
    const fs = await import('expo-file-system/legacy');
    if (fs.documentDirectory) await fs.writeAsStringAsync(fs.documentDirectory + fileName, 'true');
  } catch { /* The app remains usable if local persistence is unavailable. */ }
}
