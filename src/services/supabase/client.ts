import { createClient, type SupportedStorage } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim() ?? '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? '';

function isValidProjectUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.hostname === 'localhost';
  } catch {
    return false;
  }
}

export const supabaseConfigurationError =
  !supabaseUrl || !supabaseAnonKey
    ? 'Supabase authentication is not configured. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.'
    : !isValidProjectUrl(supabaseUrl)
      ? 'Supabase authentication configuration is invalid. Check EXPO_PUBLIC_SUPABASE_URL.'
      : null;

const nativeSecureStorage: SupportedStorage = {
  getItem: async (key) => (await import('expo-secure-store')).getItemAsync(key),
  setItem: async (key, value) => (await import('expo-secure-store')).setItemAsync(key, value),
  removeItem: async (key) => (await import('expo-secure-store')).deleteItemAsync(key),
};

const webStorage: SupportedStorage = {
  getItem: async (key) => {
    try { return typeof localStorage === 'undefined' ? null : localStorage.getItem(key); }
    catch { return null; }
  },
  setItem: async (key, value) => {
    try { if (typeof localStorage !== 'undefined') localStorage.setItem(key, value); }
    catch { /* Browser storage can be unavailable in private or restricted contexts. */ }
  },
  removeItem: async (key) => {
    try { if (typeof localStorage !== 'undefined') localStorage.removeItem(key); }
    catch { /* Browser storage can be unavailable in private or restricted contexts. */ }
  },
};

const isWeb = process.env.EXPO_OS === 'web';

export const supabase = supabaseConfigurationError
  ? null
  : createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        storage: isWeb ? webStorage : nativeSecureStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    });
