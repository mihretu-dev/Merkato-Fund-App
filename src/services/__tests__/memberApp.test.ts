import test from 'node:test';
import assert from 'node:assert/strict';
import { authService, validateEthiopianPhone } from '../api/authService';
import { liveDrawService } from '../api/liveDrawService';
import { memberService } from '../api/memberService';
import { formatETB, formatETBCompact } from '../../domain/calculations/currency';
import { SAMPLE_MEMBER_PROFILE } from '../mock/sampleData';
import { DEVELOPMENT_SAMPLE_CREDENTIALS, developmentAuthService } from '../mock/DevelopmentAuthService';
import { canUseDevelopmentMockAuth, useAuthStore } from '../../stores/useAuthStore';
import { useMemberStore } from '../../stores/useMemberStore';

async function withDevelopmentFlag<T>(value: boolean, run: () => Promise<T>): Promise<T> {
  const original = Object.getOwnPropertyDescriptor(globalThis, '__DEV__');
  Object.defineProperty(globalThis, '__DEV__', { value, configurable: true });
  try { return await run(); }
  finally {
    if (original) Object.defineProperty(globalThis, '__DEV__', original);
    else Reflect.deleteProperty(globalThis, '__DEV__');
  }
}

async function withBackendLoginSpy<T>(run: () => Promise<T>): Promise<{ result: T; calls: number }> {
  const original = authService.login;
  let calls = 0;
  authService.login = async (credentials) => { calls += 1; return original.call(authService, credentials); };
  try { return { result: await run(), calls }; }
  finally { authService.login = original; }
}
async function withBackendLogoutSpy<T>(run: () => Promise<T>): Promise<{ result: T; calls: number }> {
  const original = authService.logout;
  let calls = 0;
  authService.logout = async () => { calls += 1; await original.call(authService); };
  try { return { result: await run(), calls }; }
  finally { authService.logout = original; }
}
test('Phone validation accepts Ethiopian numbers and rejects invalid strings', () => {
  assert.equal(validateEthiopianPhone('0912345678'), null);
  assert.equal(validateEthiopianPhone('+251912345678'), null);
  assert.equal(validateEthiopianPhone('0712345678'), null);
  assert.ok(validateEthiopianPhone('') !== null);
  assert.ok(validateEthiopianPhone('12345') !== null);
});

test('Backend authentication and OTP remain unavailable without a server', async () => {
  const login = await authService.login({ phoneNumber: '0912345678', password: 'password123' });
  assert.equal(login.ok, false);
  assert.equal(login.code, 'BACKEND_UNAVAILABLE');
  const otp = await authService.verifyPasswordResetOtp('0912345678', '123456', 'newpass123');
  assert.equal(otp.ok, false);
  assert.equal(otp.code, 'BACKEND_UNAVAILABLE');
});

test('Development mock accepts only the fixed sample account and returns sample identity', async () => {
  await withDevelopmentFlag(true, async () => {
    const success = await developmentAuthService.login(DEVELOPMENT_SAMPLE_CREDENTIALS);
    assert.equal(success.ok, true);
    assert.equal(success.data?.memberCode, SAMPLE_MEMBER_PROFILE.memberCode);
    const wrongPassword = await developmentAuthService.login({ ...DEVELOPMENT_SAMPLE_CREDENTIALS, password: 'wrong-pass' });
    assert.equal(wrongPassword.ok, false);
    assert.equal(wrongPassword.code, 'INVALID_CREDENTIALS');
  });
});

test('Development sample sign-in loads member data and uses normal authenticated navigation state', async () => {
  await withDevelopmentFlag(true, async () => {
    const tracked = await withBackendLoginSpy(() => useAuthStore.getState().attemptLogin(DEVELOPMENT_SAMPLE_CREDENTIALS));
    const result = tracked.result;
    assert.equal(tracked.calls, 0);
    assert.equal(result.ok, true);
    assert.equal(useAuthStore.getState().isAuthenticated, true);
    assert.equal(useAuthStore.getState().isDevelopmentSampleSession, true);
    assert.equal(useMemberStore.getState().profile.memberCode, SAMPLE_MEMBER_PROFILE.memberCode);
    assert.ok(useMemberStore.getState().tickets.length > 0);
    const loggedOut = await withBackendLogoutSpy(() => useAuthStore.getState().logout());
    assert.equal(loggedOut.calls, 0);
    assert.equal(useAuthStore.getState().isAuthenticated, false);
    assert.equal(useAuthStore.getState().isDevelopmentSampleSession, false);
  });
});

test('Invalid sample credentials show an error and do not open a member session', async () => {
  await withDevelopmentFlag(true, async () => {
    const result = await useAuthStore.getState().attemptLogin({ ...DEVELOPMENT_SAMPLE_CREDENTIALS, password: 'incorrect' });
    assert.equal(result.ok, false);
    assert.equal(result.code, 'INVALID_CREDENTIALS');
    assert.equal(useAuthStore.getState().isAuthenticated, false);
  });
});

test('Production builds do not use development mock authentication', async () => {
  assert.equal(canUseDevelopmentMockAuth(false), false);
  await withDevelopmentFlag(false, async () => {
    const tracked = await withBackendLoginSpy(() => useAuthStore.getState().attemptLogin(DEVELOPMENT_SAMPLE_CREDENTIALS));
    const result = tracked.result;
    assert.equal(tracked.calls, 0);
    assert.equal(result.ok, false);
    assert.equal(result.code, 'INVALID_CREDENTIALS');
    assert.equal(useAuthStore.getState().isAuthenticated, false);
    assert.equal(useAuthStore.getState().isDevelopmentSampleSession, false);
  });
});

test('MemberService provides sample snapshot and rejects live deposits honestly', async () => {
  const snapshot = await memberService.getMemberSnapshot();
  assert.ok(snapshot.profile.fullName.length > 0);
  assert.ok(snapshot.tickets.length > 0);
  const deposit = await memberService.submitDepositRequest(150, 'telebirr');
  assert.equal(deposit.ok, false);
  assert.equal(deposit.code, 'BACKEND_UNAVAILABLE');
});

test('Live draw service cannot simulate availability or a result', async () => {
  assert.equal((await liveDrawService.setOnline(true)).ok, false);
  assert.equal((await liveDrawService.spin()).ok, false);
  const snapshot = await liveDrawService.getSnapshot();
  assert.equal(snapshot.connection, 'unavailable');
  assert.equal(snapshot.picker, null);
  assert.equal(snapshot.winner, null);
});

test('Currency formatting formats ETB cleanly', () => {
  assert.equal(formatETB(1850), 'ETB 1,850.00');
  assert.equal(formatETBCompact(1_000_000), '1M ETB');
});