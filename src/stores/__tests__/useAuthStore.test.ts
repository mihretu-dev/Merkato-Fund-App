import test from 'node:test';
import assert from 'node:assert/strict';
import type { Session } from '@supabase/supabase-js';
import { authService } from '@/src/services/api/authService';
import { useAuthStore } from '@/src/stores/useAuthStore';

const restoredSession = { access_token: 'restored-access-token' } as Session;

test('auth initialization restores the Supabase session and follows auth state changes', async () => {
  const originalGetSession = authService.getSession;
  const originalOnAuthStateChange = authService.onAuthStateChange;
  let listener: ((session: Session | null) => void) | undefined;
  authService.getSession = async () => restoredSession;
  authService.onAuthStateChange = (callback) => {
    listener = callback;
    return { unsubscribe: () => { listener = undefined; } };
  };
  useAuthStore.setState({ authReady: false, isRestoringSession: false, isAuthenticated: false, isDevelopmentSampleSession: false, session: null });
  try {
    await useAuthStore.getState().initializeAuth();
    assert.equal(useAuthStore.getState().authReady, true);
    assert.equal(useAuthStore.getState().session, restoredSession);
    assert.equal(useAuthStore.getState().isAuthenticated, true);
    assert.equal(useAuthStore.getState().isDevelopmentSampleSession, false);
    listener?.(null);
    assert.equal(useAuthStore.getState().isAuthenticated, false);
    assert.equal(useAuthStore.getState().session, null);
  } finally {
    authService.getSession = originalGetSession;
    authService.onAuthStateChange = originalOnAuthStateChange;
    useAuthStore.setState({ authReady: false, isRestoringSession: false, isAuthenticated: false, isDevelopmentSampleSession: false, session: null });
  }
});

test('real Supabase sign-in state contains a session and is not marked as sample auth', async () => {
  const originalLogin = authService.login;
  authService.login = async () => ({ ok: true, code: 'OK', message: 'Signed in.', data: restoredSession });
  useAuthStore.setState({ isAuthenticated: false, isDevelopmentSampleSession: false, session: null });
  try {
    const result = await useAuthStore.getState().attemptLogin({ phoneNumber: '0911234567', password: 'password123' });
    assert.equal(result.ok, true);
    assert.equal(useAuthStore.getState().session, restoredSession);
    assert.equal(useAuthStore.getState().isAuthenticated, true);
    assert.equal(useAuthStore.getState().isDevelopmentSampleSession, false);
  } finally {
    authService.login = originalLogin;
    useAuthStore.setState({ isAuthenticated: false, isDevelopmentSampleSession: false, session: null });
  }
});

test('biometric unlock accepts only a validated persisted Supabase session', async () => {
  const originalGetValidatedSession = authService.getValidatedSession;
  useAuthStore.setState({ isAuthenticated: false, isDevelopmentSampleSession: false, session: null });
  try {
    authService.getValidatedSession = async () => null;
    assert.equal(await useAuthStore.getState().unlockPersistedSession(), false);
    assert.equal(useAuthStore.getState().isAuthenticated, false);
    assert.match(useAuthStore.getState().authError ?? '', /Sign in with your phone number and password/);

    authService.getValidatedSession = async () => restoredSession;
    assert.equal(await useAuthStore.getState().unlockPersistedSession(), true);
    assert.equal(useAuthStore.getState().session, restoredSession);
    assert.equal(useAuthStore.getState().isAuthenticated, true);
    assert.equal(useAuthStore.getState().isDevelopmentSampleSession, false);
  } finally {
    authService.getValidatedSession = originalGetValidatedSession;
    useAuthStore.setState({ isAuthenticated: false, isDevelopmentSampleSession: false, session: null, isLoading: false, authError: null });
  }
});
