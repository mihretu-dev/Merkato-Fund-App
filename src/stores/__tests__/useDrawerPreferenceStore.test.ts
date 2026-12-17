import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiRequestError } from '@/src/services/api/authenticatedApiClient';
import { drawerPreferenceService } from '@/src/services/api/drawerPreferenceService';
import { useDrawerPreferenceStore } from '@/src/stores/useDrawerPreferenceStore';

test('loads actual backend preference and switches only after PATCH confirmation', async () => {
  const originalLoad = drawerPreferenceService.load;
  const originalUpdate = drawerPreferenceService.update;
  let requestedValue: boolean | undefined;
  drawerPreferenceService.load = async () => ({ memberId: 'member-id', drawerEnabled: false });
  drawerPreferenceService.update = async (enabled) => { requestedValue = enabled; return { memberId: 'member-id', drawerEnabled: enabled, changed: true }; };
  useDrawerPreferenceStore.getState().clear();
  try {
    await useDrawerPreferenceStore.getState().loadForSession('supabase-user-id', false);
    assert.equal(useDrawerPreferenceStore.getState().enabled, false);
    assert.equal(useDrawerPreferenceStore.getState().status, 'available');
    assert.equal(await useDrawerPreferenceStore.getState().toggle(), true);
    assert.equal(requestedValue, true);
    assert.equal(useDrawerPreferenceStore.getState().enabled, true);
  } finally {
    drawerPreferenceService.load = originalLoad;
    drawerPreferenceService.update = originalUpdate;
    useDrawerPreferenceStore.getState().clear();
  }
});

test('failed update restores the last server-confirmed preference', async () => {
  const originalLoad = drawerPreferenceService.load;
  const originalUpdate = drawerPreferenceService.update;
  drawerPreferenceService.load = async () => ({ memberId: 'member-id', drawerEnabled: false });
  drawerPreferenceService.update = async () => { throw new ApiRequestError('Service unavailable', 503); };
  useDrawerPreferenceStore.getState().clear();
  try {
    await useDrawerPreferenceStore.getState().loadForSession('supabase-user-id', false);
    assert.equal(await useDrawerPreferenceStore.getState().toggle(), false);
    assert.equal(useDrawerPreferenceStore.getState().enabled, false);
    assert.equal(useDrawerPreferenceStore.getState().isUpdating, false);
    assert.equal(useDrawerPreferenceStore.getState().error, 'Service unavailable');
  } finally {
    drawerPreferenceService.load = originalLoad;
    drawerPreferenceService.update = originalUpdate;
    useDrawerPreferenceStore.getState().clear();
  }
});

test('duplicate taps are ignored while a preference update is pending', async () => {
  const originalLoad = drawerPreferenceService.load;
  const originalUpdate = drawerPreferenceService.update;
  let updateCalls = 0;
  drawerPreferenceService.load = async () => ({ memberId: 'member-id', drawerEnabled: false });
  drawerPreferenceService.update = async (enabled) => {
    updateCalls += 1;
    await new Promise((resolve) => setTimeout(resolve, 20));
    return { memberId: 'member-id', drawerEnabled: enabled, changed: true };
  };
  useDrawerPreferenceStore.getState().clear();
  try {
    await useDrawerPreferenceStore.getState().loadForSession('supabase-user-id', false);
    const first = useDrawerPreferenceStore.getState().toggle();
    const second = useDrawerPreferenceStore.getState().toggle();
    assert.equal(await second, false);
    assert.equal(await first, true);
    assert.equal(updateCalls, 1);
  } finally {
    drawerPreferenceService.load = originalLoad;
    drawerPreferenceService.update = originalUpdate;
    useDrawerPreferenceStore.getState().clear();
  }
});

test('sample sessions never call the real drawer preference service', async () => {
  const originalLoad = drawerPreferenceService.load;
  let loadCalls = 0;
  drawerPreferenceService.load = async () => { loadCalls += 1; return { memberId: 'member-id', drawerEnabled: true }; };
  useDrawerPreferenceStore.getState().clear();
  try {
    await useDrawerPreferenceStore.getState().loadForSession(null, true);
    assert.equal(loadCalls, 0);
    assert.equal(useDrawerPreferenceStore.getState().enabled, null);
    assert.equal(useDrawerPreferenceStore.getState().status, 'unavailable');
  } finally {
    drawerPreferenceService.load = originalLoad;
    useDrawerPreferenceStore.getState().clear();
  }
});

test('failed initial preference load can retry the safe service flow and show loading state', async () => {
  const originalLoad = drawerPreferenceService.load;
  let finishRetry: ((value: { memberId: string; drawerEnabled: boolean }) => void) | undefined;
  let loadCalls = 0;
  drawerPreferenceService.load = async () => {
    loadCalls += 1;
    if (loadCalls === 1) throw new ApiRequestError('Temporary failure', 503);
    return new Promise((resolve) => { finishRetry = resolve; });
  };
  useDrawerPreferenceStore.getState().clear();
  try {
    await useDrawerPreferenceStore.getState().loadForSession('supabase-user-id', false);
    assert.equal(useDrawerPreferenceStore.getState().status, 'unavailable');
    const retry = useDrawerPreferenceStore.getState().retryLoad();
    assert.equal(useDrawerPreferenceStore.getState().status, 'loading');
    assert.equal(useDrawerPreferenceStore.getState().enabled, null);
    await useDrawerPreferenceStore.getState().retryLoad();
    assert.equal(loadCalls, 2);
    finishRetry?.({ memberId: 'member-id', drawerEnabled: true });
    await retry;
    assert.equal(useDrawerPreferenceStore.getState().status, 'available');
    assert.equal(useDrawerPreferenceStore.getState().enabled, true);
  } finally {
    drawerPreferenceService.load = originalLoad;
    useDrawerPreferenceStore.getState().clear();
  }
});

test('preference reload failure preserves the last server-confirmed value', async () => {
  const originalLoad = drawerPreferenceService.load;
  let fail = false;
  drawerPreferenceService.load = async () => {
    if (fail) throw new ApiRequestError('Temporary failure', 503);
    return { memberId: 'member-id', drawerEnabled: true };
  };
  useDrawerPreferenceStore.getState().clear();
  try {
    await useDrawerPreferenceStore.getState().loadForSession('supabase-user-id', false);
    fail = true;
    await useDrawerPreferenceStore.getState().retryLoad();
    assert.equal(useDrawerPreferenceStore.getState().status, 'unavailable');
    assert.equal(useDrawerPreferenceStore.getState().enabled, true);
  } finally {
    drawerPreferenceService.load = originalLoad;
    useDrawerPreferenceStore.getState().clear();
  }
});
