import test from 'node:test';
import assert from 'node:assert/strict';
import type { Session, SupabaseClient } from '@supabase/supabase-js';
import { createAuthService } from '../authService';

const sampleSession = { access_token: 'test-access-token', refresh_token: 'test-refresh-token', user: { id: 'test-user-id' } } as Session;

function fakeClient() {
  const calls: Array<{ name: string; value?: unknown }> = [];
  let session: Session | null = sampleSession;
  let listener: ((event: string, value: Session | null) => void) | undefined;
  const client = {
    auth: {
      signInWithPassword: async (credentials: unknown) => {
        calls.push({ name: 'signInWithPassword', value: credentials });
        return { data: { session }, error: null };
      },
      getSession: async () => ({ data: { session }, error: null }),
      getUser: async () => ({ data: { user: session?.user ?? null }, error: null }),
      signOut: async (options: unknown) => {
        calls.push({ name: 'signOut', value: options });
        session = null;
        listener?.('SIGNED_OUT', null);
        return { error: null };
      },
      onAuthStateChange: (callback: typeof listener) => {
        listener = callback;
        return { data: { subscription: { unsubscribe: () => { listener = undefined; } } } };
      },
    },
  } as unknown as SupabaseClient;
  return { client, calls };
}

test('Supabase phone sign-in returns a session and normalizes local Ethiopian numbers', async () => {
  const { client, calls } = fakeClient();
  const service = createAuthService(client);
  const result = await service.login({ phoneNumber: '0911 234 567', password: 'password123' });
  assert.equal(result.ok, true);
  assert.equal(result.data, sampleSession);
  assert.deepEqual(calls[0], { name: 'signInWithPassword', value: { phone: '+251911234567', password: 'password123' } });
});

test('Supabase session and access token are exposed and sign-out clears the local session', async () => {
  const { client, calls } = fakeClient();
  const service = createAuthService(client);
  assert.equal(await service.getSession(), sampleSession);
  assert.equal(await service.getAccessToken(), 'test-access-token');
  await service.logout();
  assert.deepEqual(calls[0], { name: 'signOut', value: { scope: 'local' } });
  assert.equal(await service.getSession(), null);
});

test('persisted session is returned for biometric unlock only after Supabase validates its user', async () => {
  const { client } = fakeClient();
  const service = createAuthService(client);
  assert.equal(await service.getValidatedSession(), sampleSession);
});

test('missing Supabase configuration returns a clear unavailable result without credentials', async () => {
  const service = createAuthService(null, 'Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.');
  const result = await service.login({ phoneNumber: '0911234567', password: 'password123' });
  assert.equal(result.ok, false);
  assert.equal(result.code, 'BACKEND_UNAVAILABLE');
  assert.match(result.message, /EXPO_PUBLIC_SUPABASE_URL/);
  assert.equal(await service.getSession(), null);
});

test('invalid credentials do not call Supabase', async () => {
  const { client, calls } = fakeClient();
  const service = createAuthService(client);
  const result = await service.login({ phoneNumber: '123', password: 'short' });
  assert.equal(result.ok, false);
  assert.equal(result.code, 'VALIDATION_ERROR');
  assert.equal(calls.length, 0);
});
