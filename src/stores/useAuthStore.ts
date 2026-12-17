import { create } from 'zustand';
import type { Session } from '@supabase/supabase-js';
import { LoginCredentials, MemberProfile, ServiceActionResult } from '@/src/domain/types';
import { authService } from '@/src/services/api/authService';
import { developmentAuthService, targetsDevelopmentSampleAccount } from '@/src/services/mock/DevelopmentAuthService';
import { useMemberStore } from '@/src/stores/useMemberStore';
import { canUseDemoAuth } from '@/src/config/demoAuth';

export function isDevelopmentBuild(): boolean {
  return typeof __DEV__ !== 'undefined' && __DEV__;
}

export function canUseDevelopmentMockAuth(isDevelopment = isDevelopmentBuild()): boolean {
  return canUseDemoAuth(isDevelopment);
}

interface AuthState {
  isAuthenticated: boolean;
  isDevelopmentSampleSession: boolean;
  session: Session | null;
  isRestoringSession: boolean;
  authReady: boolean;
  isLoading: boolean;
  authError: string | null;
  lastAttemptedPhone: string;
  initializeAuth: () => Promise<void>;
  unlockPersistedSession: () => Promise<boolean>;
  attemptLogin: (credentials: LoginCredentials) => Promise<ServiceActionResult<MemberProfile | Session>>;
  clearAuthError: () => void;
  logout: () => Promise<void>;
}

let authSubscription: { unsubscribe: () => void } | null = null;

export const useAuthStore = create<AuthState>((set, get) => ({
  isAuthenticated: false,
  isDevelopmentSampleSession: false,
  session: null,
  isRestoringSession: false,
  authReady: false,
  isLoading: false,
  authError: null,
  lastAttemptedPhone: '',

  initializeAuth: async () => {
    if (get().authReady || get().isRestoringSession) return;
    set({ isRestoringSession: true, authError: null });
    try {
      const session = await authService.getSession();
      set({ session, isAuthenticated: Boolean(session), isDevelopmentSampleSession: false });
      authSubscription?.unsubscribe();
      authSubscription = authService.onAuthStateChange((nextSession) => {
        if (get().isDevelopmentSampleSession) return;
        set({ session: nextSession, isAuthenticated: Boolean(nextSession) });
      });
    } catch {
      set({ session: null, isAuthenticated: false, authError: 'Could not restore the saved Supabase session.' });
    } finally {
      set({ isRestoringSession: false, authReady: true });
    }
  },

  unlockPersistedSession: async () => {
    set({ isLoading: true, authError: null });
    try {
      const session = await authService.getValidatedSession();
      if (!session) {
        set({ isLoading: false, authError: 'No valid saved sign-in session was found. Sign in with your phone number and password.' });
        return false;
      }
      set({ session, isAuthenticated: true, isDevelopmentSampleSession: false, isLoading: false, authError: null });
      return true;
    } catch {
      set({ isLoading: false, authError: 'Could not verify the saved sign-in session. Sign in with your phone number and password.' });
      return false;
    }
  },

  attemptLogin: async (credentials) => {
    set({ isLoading: true, authError: null, lastAttemptedPhone: credentials.phoneNumber });
    const isSamplePhone = targetsDevelopmentSampleAccount(credentials.phoneNumber);
    const isSampleAccount = canUseDevelopmentMockAuth() && isSamplePhone;
    let result: ServiceActionResult<MemberProfile | Session>;

    if (isSamplePhone && !isSampleAccount) {
      result = { ok: false, code: 'INVALID_CREDENTIALS', message: 'The development sample account is available only in development or preview builds.' };
    } else if (isSampleAccount) {
      result = await developmentAuthService.login(credentials);
      if (result.ok) {
        try {
          if (await authService.getSession()) await authService.logout();
          await useMemberStore.getState().loadSnapshot();
          set({ session: null, isAuthenticated: true, isDevelopmentSampleSession: true, isLoading: false, authError: null });
          return result;
        } catch {
          result = { ok: false, code: 'BACKEND_UNAVAILABLE', message: 'Could not clear an existing Supabase session before starting the development sample session.' };
        }
      }
    } else {
      result = await authService.login(credentials);
      if (result.ok && result.data && 'access_token' in result.data) {
        set({ session: result.data, isAuthenticated: true, isDevelopmentSampleSession: false, isLoading: false, authError: null });
        return result;
      }
    }

    set({ isAuthenticated: false, isDevelopmentSampleSession: false, session: null, isLoading: false, authError: result.message });
    return result;
  },

  clearAuthError: () => set({ authError: null }),

  logout: async () => {
    const isDevelopmentSampleSession = get().isDevelopmentSampleSession;
    try {
      if (!isDevelopmentSampleSession) await authService.logout();
      set({ isAuthenticated: false, isDevelopmentSampleSession: false, session: null, authError: null });
    } catch {
      set({ authError: 'Could not clear the saved Supabase session. Please try signing out again.' });
      throw new Error('Supabase sign-out failed');
    }
  },
}));
