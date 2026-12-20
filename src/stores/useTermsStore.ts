import { Platform } from 'react-native';
import { create } from 'zustand';
import { acceptTerms, type TermsStorage } from '@/src/legal/terms';

const key = 'merkato_accepted_terms_version';
const storage: TermsStorage = {
  async read() {
    if (Platform.OS === 'web') return typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
    const fs = await import('expo-file-system/legacy');
    if (!fs.documentDirectory) return null;
    const path = fs.documentDirectory + key + '.txt';
    return (await fs.getInfoAsync(path)).exists ? fs.readAsStringAsync(path) : null;
  },
  async write(version) {
    if (Platform.OS === 'web') {
      if (typeof localStorage === 'undefined') throw new Error('Storage unavailable');
      localStorage.setItem(key, version);
      return;
    }
    const fs = await import('expo-file-system/legacy');
    if (!fs.documentDirectory) throw new Error('Storage unavailable');
    await fs.writeAsStringAsync(fs.documentDirectory + key + '.txt', version);
  },
};

interface TermsState {
  ready: boolean;
  acceptedVersion: string | null;
  saving: boolean;
  saveFailed: boolean;
  hydrate: () => Promise<void>;
  accept: () => Promise<boolean>;
}

export const useTermsStore = create<TermsState>((set, get) => ({
  ready: false, acceptedVersion: null, saving: false, saveFailed: false,
  async hydrate() {
    try { set({ acceptedVersion: await storage.read() }); }
    catch { set({ acceptedVersion: null }); }
    finally { set({ ready: true }); }
  },
  async accept() {
    if (get().saving) return false;
    set({ saving: true, saveFailed: false });
    try {
      const acceptedVersion = await acceptTerms(storage);
      set({ acceptedVersion });
      return true;
    } catch {
      set({ saveFailed: true });
      return false;
    } finally { set({ saving: false }); }
  },
}));
