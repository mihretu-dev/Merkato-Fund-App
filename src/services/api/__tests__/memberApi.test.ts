import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiRequestError, createAuthenticatedApiClient, type AuthenticatedApiClient } from '../authenticatedApiClient';
import { createDrawerPreferenceService } from '../drawerPreferenceService';

function response(body: unknown, status = 200): Response {
  return new Response(body === null ? '' : JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

test('authenticated API attaches the current Supabase bearer token', async () => {
  let requestHeaders: Headers | undefined;
  const client = createAuthenticatedApiClient({
    baseUrl: 'https://api.example.test/',
    getAccessToken: async () => 'current-supabase-token',
    fetchImpl: async (_url, init) => { requestHeaders = new Headers(init?.headers); return response({ ok: true }); },
  });
  assert.deepEqual(await client.request('/protected'), { ok: true });
  assert.equal(requestHeaders?.get('Authorization'), 'Bearer current-supabase-token');
});

test('authenticated API clearly rejects missing configuration and expired sessions', async () => {
  const missing = createAuthenticatedApiClient({ baseUrl: '', getAccessToken: async () => 'token' });
  await assert.rejects(missing.request('/protected'), /EXPO_PUBLIC_API_BASE_URL/);
  const noSession = createAuthenticatedApiClient({ baseUrl: 'https://api.example.test', getAccessToken: async () => null });
  await assert.rejects(noSession.request('/protected'), (error: unknown) => error instanceof ApiRequestError && error.code === 'SESSION_EXPIRED');
});

test('already-linked member loads saved preference without attempting a link', async () => {
  const calls: string[] = [];
  const client: AuthenticatedApiClient = { request: async <T>(path: string) => { calls.push(path); return { memberId: 'member-id', drawerEnabled: true } as T; } };
  const preference = await createDrawerPreferenceService(client).load();
  assert.deepEqual(preference, { memberId: 'member-id', drawerEnabled: true });
  assert.deepEqual(calls, ['/api/v1/members/me/drawer-preference']);
});

test('404 preference links the authenticated member then fetches the persisted preference', async () => {
  const calls: string[] = [];
  const client: AuthenticatedApiClient = { request: async <T>(path: string, init?: RequestInit) => {
    calls.push(`${init?.method ?? 'GET'} ${path}`);
    if (calls.length === 1) throw new ApiRequestError('not linked', 404);
    if (calls.length === 2) return { linked: true, memberId: 'member-id' } as T;
    return { memberId: 'member-id', drawerEnabled: false } as T;
  } };
  assert.deepEqual(await createDrawerPreferenceService(client).load(), { memberId: 'member-id', drawerEnabled: false });
  assert.deepEqual(calls, [
    'GET /api/v1/members/me/drawer-preference',
    'POST /api/v1/members/me/link',
    'GET /api/v1/members/me/drawer-preference',
  ]);
});

test('409 during member linking retries preference GET to recover existing link', async () => {
  const calls: string[] = [];
  const client: AuthenticatedApiClient = { request: async <T>(path: string, init?: RequestInit) => {
    calls.push(`${init?.method ?? 'GET'} ${path}`);
    if (calls.length === 1) throw new ApiRequestError('not linked', 404);
    if (calls.length === 2) throw new ApiRequestError('already linked', 409);
    return { memberId: 'member-id', drawerEnabled: true } as T;
  } };
  assert.deepEqual(await createDrawerPreferenceService(client).load(), { memberId: 'member-id', drawerEnabled: true });
  assert.deepEqual(calls, [
    'GET /api/v1/members/me/drawer-preference',
    'POST /api/v1/members/me/link',
    'GET /api/v1/members/me/drawer-preference',
  ]);
});

test('drawer preference PATCH sends enabled boolean and returns server-confirmed value', async () => {
  let body: string | undefined;
  const client: AuthenticatedApiClient = { request: async <T>(_path: string, init?: RequestInit) => {
    body = init?.body as string;
    return { memberId: 'member-id', drawerEnabled: true, changed: true } as T;
  } };
  const result = await createDrawerPreferenceService(client).update(true);
  assert.deepEqual(JSON.parse(body ?? ''), { enabled: true });
  assert.deepEqual(result, { memberId: 'member-id', drawerEnabled: true, changed: true });
});
