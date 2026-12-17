import { create } from 'zustand';
import { ApiRequestError } from '@/src/services/api/authenticatedApiClient';
import { drawerPreferenceService, type DrawerPreference } from '@/src/services/api/drawerPreferenceService';

type PreferenceStatus = 'unknown' | 'loading' | 'available' | 'unavailable';

interface DrawerPreferenceState {
  sessionUserId: string | null;
  memberId: string | null;
  enabled: boolean | null;
  status: PreferenceStatus;
  isUpdating: boolean;
  error: string | null;
  loadForSession: (sessionUserId: string | null, isDevelopmentSampleSession: boolean) => Promise<void>;
  retryLoad: () => Promise<void>;
  toggle: () => Promise<boolean>;
  clear: () => void;
}

let operation = 0;
let requestInFlight = false;

function errorMessage(error: unknown): string {
  return error instanceof ApiRequestError ? error.message : 'Could not load draw participation. Please try again.';
}

function clearState(set: (partial: Partial<DrawerPreferenceState>) => void) {
  operation += 1;
  requestInFlight = false;
  set({ sessionUserId: null, memberId: null, enabled: null, status: 'unknown', isUpdating: false, error: null });
}

export const useDrawerPreferenceStore = create<DrawerPreferenceState>((set, get) => ({
  sessionUserId: null,
  memberId: null,
  enabled: null,
  status: 'unknown',
  isUpdating: false,
  error: null,

  loadForSession: async (sessionUserId, isDevelopmentSampleSession) => {
    if (isDevelopmentSampleSession) {
      clearState(set);
      set({ status: 'unavailable' });
      return;
    }
    if (!sessionUserId) {
      clearState(set);
      return;
    }
    if (get().sessionUserId === sessionUserId && (get().status === 'loading' || requestInFlight)) return;
    const previous = get();
    const sameSession = previous.sessionUserId === sessionUserId;
    const currentOperation = ++operation;
    requestInFlight = true;
    set({ sessionUserId, memberId: sameSession ? previous.memberId : null, enabled: sameSession ? previous.enabled : null, status: 'loading', isUpdating: false, error: null });
    try {
      const preference: DrawerPreference = await drawerPreferenceService.load();
      if (operation !== currentOperation) return;
      set({ sessionUserId, memberId: preference.memberId, enabled: preference.drawerEnabled, status: 'available', error: null });
    } catch (error) {
      if (operation !== currentOperation) return;
      set({ memberId: sameSession ? previous.memberId : null, enabled: sameSession ? previous.enabled : null, status: 'unavailable', error: errorMessage(error) });
    } finally {
      if (operation === currentOperation) requestInFlight = false;
    }
  },

  retryLoad: async () => {
    const current = get();
    if (!current.sessionUserId || current.status === 'loading' || requestInFlight) return;
    await get().loadForSession(current.sessionUserId, false);
  },

  toggle: async () => {
    const current = get();
    if (current.status !== 'available' || current.enabled === null || requestInFlight) return false;
    requestInFlight = true;
    const currentOperation = operation;
    const nextEnabled = !current.enabled;
    set({ isUpdating: true, error: null });
    try {
      const result = await drawerPreferenceService.update(nextEnabled);
      if (operation !== currentOperation) return false;
      set({ memberId: result.memberId, enabled: result.drawerEnabled, isUpdating: false, status: 'available', error: null });
      return true;
    } catch (error) {
      if (operation === currentOperation) set({ enabled: current.enabled, isUpdating: false, status: 'available', error: errorMessage(error) });
      return false;
    } finally {
      if (operation === currentOperation) requestInFlight = false;
    }
  },

  clear: () => clearState(set),
}));
