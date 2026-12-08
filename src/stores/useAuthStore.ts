import { create } from 'zustand';
import { LoginCredentials, ServiceActionResult, MemberProfile } from '@/src/domain/types';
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
  isLoading: boolean;
  authError: string | null;
  lastAttemptedPhone: string;
  attemptLogin: (credentials: LoginCredentials) => Promise<ServiceActionResult<MemberProfile>>;
  clearAuthError: () => void;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  isAuthenticated: false,
  isDevelopmentSampleSession: false,
  isLoading: false,
  authError: null,
  lastAttemptedPhone: '',

  attemptLogin: async (credentials) => {
    set({ isLoading: true, authError: null, lastAttemptedPhone: credentials.phoneNumber });
    const isSamplePhone = targetsDevelopmentSampleAccount(credentials.phoneNumber);
    const isSampleAccount = canUseDevelopmentMockAuth() && isSamplePhone;
    const result = isSamplePhone
      ? isSampleAccount
        ? await developmentAuthService.login(credentials)
        : { ok: false, code: 'INVALID_CREDENTIALS' as const, message: 'The development sample account is available only in development builds.' }
      : await authService.login(credentials);

    if (result.ok && result.data) {
      if (isSampleAccount) await useMemberStore.getState().loadSnapshot();
      else useMemberStore.setState({ profile: result.data });
      set({ isAuthenticated: true, isDevelopmentSampleSession: isSampleAccount, isLoading: false, authError: null });
    } else {
      set({ isAuthenticated: false, isDevelopmentSampleSession: false, isLoading: false, authError: result.message });
    }
    return result;
  },

  clearAuthError: () => set({ authError: null }),

  logout: async () => {
    if (!get().isDevelopmentSampleSession) await authService.logout();
    set({ isAuthenticated: false, isDevelopmentSampleSession: false, authError: null });
  },
}));
