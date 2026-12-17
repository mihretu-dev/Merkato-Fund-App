export class ApiRequestError extends Error {
  constructor(message: string, readonly status?: number, readonly code?: string) {
    super(message);
    this.name = 'ApiRequestError';
  }
}

export interface AuthenticatedApiClient {
  request<T>(path: string, init?: RequestInit): Promise<T>;
}

interface ClientOptions {
  baseUrl: string;
  getAccessToken: () => Promise<string | null>;
  onUnauthorized?: () => Promise<void>;
  fetchImpl?: typeof fetch;
}

export function createAuthenticatedApiClient({ baseUrl, getAccessToken, onUnauthorized, fetchImpl = fetch }: ClientOptions): AuthenticatedApiClient {
  const normalizedBaseUrl = baseUrl.trim().replace(/\/+$/, '');
  let validBaseUrl = false;
  try {
    const parsed = new URL(normalizedBaseUrl);
    validBaseUrl = parsed.protocol === 'https:' || parsed.hostname === 'localhost';
  } catch { /* Report configuration error from request(). */ }
  return {
    async request<T>(path: string, init: RequestInit = {}): Promise<T> {
      if (!normalizedBaseUrl) throw new ApiRequestError('Member API is not configured. Set EXPO_PUBLIC_API_BASE_URL.');
      if (!validBaseUrl) throw new ApiRequestError('Member API base URL is invalid. Check EXPO_PUBLIC_API_BASE_URL.');
      let token: string | null;
      try { token = await getAccessToken(); }
      catch { throw new ApiRequestError('Your sign-in session could not be refreshed. Sign in again.'); }
      if (!token) throw new ApiRequestError('Your sign-in session has expired. Sign in again.', 401, 'SESSION_EXPIRED');

      const headers = new Headers(init.headers);
      headers.set('Authorization', `Bearer ${token}`);
      if (init.body !== undefined && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
      let response: Response;
      try { response = await fetchImpl(`${normalizedBaseUrl}${path}`, { ...init, headers }); }
      catch { throw new ApiRequestError('Could not reach the member service. Check your connection and try again.'); }

      const bodyText = await response.text();
      let body: unknown = null;
      if (bodyText) {
        try { body = JSON.parse(bodyText); }
        catch { body = null; }
      }
      if (!response.ok) {
        if (response.status === 401) {
          try { await onUnauthorized?.(); } catch { /* The session listener will clear navigation when sign-out succeeds. */ }
          throw new ApiRequestError('Your sign-in session expired. Sign in again.', 401, 'SESSION_EXPIRED');
        }
        const serverMessage = typeof body === 'object' && body !== null && 'message' in body && typeof body.message === 'string' ? body.message : null;
        throw new ApiRequestError(serverMessage ?? `Member service request failed (${response.status}).`, response.status);
      }
      return body as T;
    },
  };
}