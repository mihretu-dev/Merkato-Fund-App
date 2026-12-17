import { authService } from '@/src/services/api/authService';
import { ApiRequestError, createAuthenticatedApiClient, type AuthenticatedApiClient } from '@/src/services/api/authenticatedApiClient';

export interface DrawerPreference {
  memberId: string;
  drawerEnabled: boolean;
}

interface MemberLinkResponse {
  linked: true;
  memberId: string;
}

interface DrawerPreferenceUpdate extends DrawerPreference {
  changed: boolean;
}

const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim() ?? '';
export const memberApiConfigurationError = apiBaseUrl ? null : 'Member API is not configured. Set EXPO_PUBLIC_API_BASE_URL.';

export const memberApiClient = createAuthenticatedApiClient({
  baseUrl: apiBaseUrl,
  getAccessToken: () => authService.getAccessToken(),
  onUnauthorized: () => authService.logout(),
});

function validatePreference(value: DrawerPreference): DrawerPreference {
  if (!value || typeof value.memberId !== 'string' || !value.memberId || typeof value.drawerEnabled !== 'boolean') {
    throw new ApiRequestError('Member service returned an invalid drawer preference.');
  }
  return value;
}

export function createDrawerPreferenceService(client: AuthenticatedApiClient) {
  const getPreference = async () => validatePreference(await client.request<DrawerPreference>('/api/v1/members/me/drawer-preference'));

  return {
    async load(): Promise<DrawerPreference> {
      try {
        return await getPreference();
      } catch (error) {
        if (!(error instanceof ApiRequestError) || error.status !== 404) throw error;
      }

      try {
        const linked = await client.request<MemberLinkResponse>('/api/v1/members/me/link', { method: 'POST' });
        if (linked.linked !== true || !linked.memberId) throw new ApiRequestError('Member linking returned an invalid response.');
      } catch (error) {
        if (!(error instanceof ApiRequestError) || error.status !== 409) throw error;
      }
      return getPreference();
    },

    async update(enabled: boolean): Promise<DrawerPreferenceUpdate> {
      const result = await client.request<DrawerPreferenceUpdate>('/api/v1/members/me/drawer-preference', {
        method: 'PATCH',
        body: JSON.stringify({ enabled }),
      });
      if (!result || typeof result.memberId !== 'string' || !result.memberId || typeof result.drawerEnabled !== 'boolean' || typeof result.changed !== 'boolean') {
        throw new ApiRequestError('Member service returned an invalid drawer preference update.');
      }
      return result;
    },
  };
}

export const drawerPreferenceService = createDrawerPreferenceService(memberApiClient);
