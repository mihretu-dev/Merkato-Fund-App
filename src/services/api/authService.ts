/**
 * Merkato Fund — Authentication Service (Backend-Ready Adapter)
 *
 * Replace the body of `login`, `requestPasswordReset`, and `changePassword`
 * with real HTTPS requests once the Merkato Fund backend API is deployed.
 *
 * IMPORTANT: Never falsely authenticate users or simulate successful logins.
 */

import { IAuthService } from '@/src/services/interfaces/IAuthService';
import { LoginCredentials, MemberProfile, ServiceActionResult } from '@/src/domain/types';
import type { Session } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';
import { supabase, supabaseConfigurationError } from '@/src/services/supabase/client';

export function validateEthiopianPhone(rawPhone: string): string | null {
  const cleaned = rawPhone.replace(/[\s\-()]/g, '');
  if (!cleaned) {
    return 'Please enter your registered phone number.';
  }
  const ethiopianPattern = /^(?:\+?251|0)?[79]\d{8}$/;
  if (!ethiopianPattern.test(cleaned)) {
    return 'Enter a valid Ethiopian phone number (e.g., 0912345678 or +251912345678).';
  }
  return null;
}

class AuthService implements IAuthService {
  constructor(private readonly client: SupabaseClient | null, private readonly configurationError: string | null) {}

  async login(credentials: LoginCredentials): Promise<ServiceActionResult<Session>> {
    const phoneError = validateEthiopianPhone(credentials.phoneNumber);
    if (phoneError) {
      return {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: phoneError,
      };
    }

    if (!credentials.password || credentials.password.trim().length < 6) {
      return {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Password must be at least 6 characters.',
      };
    }

    if (this.configurationError || !this.client) {
      return { ok: false, code: 'BACKEND_UNAVAILABLE', message: this.configurationError ?? 'Supabase authentication is unavailable.' };
    }
    try {
      const { data, error } = await this.client.auth.signInWithPassword({ phone: toSupabasePhone(credentials.phoneNumber), password: credentials.password });
      if (error) {
        const invalidCredentials = error.code === 'invalid_credentials' || error.status === 400;
        return { ok: false, code: invalidCredentials ? 'INVALID_CREDENTIALS' : 'BACKEND_UNAVAILABLE', message: invalidCredentials ? 'Phone number or password is incorrect.' : error.message };
      }
      if (!data.session) return { ok: false, code: 'BACKEND_UNAVAILABLE', message: 'Sign-in did not return an active session. Confirm the phone number is verified and try again.' };
      return { ok: true, code: 'OK', message: 'Signed in successfully.', data: data.session };
    } catch {
      return { ok: false, code: 'BACKEND_UNAVAILABLE', message: 'Could not reach Supabase Auth. Check your connection and try again.' };
    }
  }

  async getSession(): Promise<Session | null> {
    if (!this.client) return null;
    const { data, error } = await this.client.auth.getSession();
    if (error) throw error;
    return data.session;
  }

  async getValidatedSession(): Promise<Session | null> {
    if (!this.client) return null;
    const session = await this.getSession();
    if (!session) return null;
    const { data, error } = await this.client.auth.getUser(session.access_token);
    if (error) throw error;
    return data.user?.id === session.user.id ? session : null;
  }

  async getAccessToken(): Promise<string | null> {
    return (await this.getSession())?.access_token ?? null;
  }

  onAuthStateChange(callback: (session: Session | null) => void): { unsubscribe: () => void } {
    if (!this.client) return { unsubscribe: () => undefined };
    const { data } = this.client.auth.onAuthStateChange((_event, session) => callback(session));
    return { unsubscribe: () => data.subscription.unsubscribe() };
  }

  async requestPasswordReset(phoneNumber: string): Promise<ServiceActionResult> {
    const phoneError = validateEthiopianPhone(phoneNumber);
    if (phoneError) {
      return {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: phoneError,
      };
    }

    await new Promise((resolve) => setTimeout(resolve, 400));

    return {
      ok: false,
      code: 'BACKEND_UNAVAILABLE',
      message:
        'Password recovery service is not connected yet. Once deployed, Merkato Fund staff or SMS recovery will handle password resets.',
    };
  }

  async verifyPasswordResetOtp(phoneNumber: string, otpCode: string, newPassword: string): Promise<ServiceActionResult> {
    const phoneError = validateEthiopianPhone(phoneNumber);
    if (phoneError) return { ok: false, code: 'VALIDATION_ERROR', message: phoneError };
    if (!/^\d{6}$/.test(otpCode)) return { ok: false, code: 'VALIDATION_ERROR', message: 'Enter the 6-digit code from SMS.' };
    if (newPassword.trim().length < 6) return { ok: false, code: 'VALIDATION_ERROR', message: 'New password must be at least 6 characters.' };
    return { ok: false, code: 'BACKEND_UNAVAILABLE', message: 'SMS verification is unavailable. No code was verified and no password was changed.' };
  }

  async changePassword(
    currentPassword: string,
    newPassword: string
  ): Promise<ServiceActionResult> {
    if (!currentPassword.trim()) {
      return {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please enter your current password.',
      };
    }
    if (newPassword.trim().length < 6) {
      return {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'New password must be at least 6 characters.',
      };
    }
    if (currentPassword === newPassword) {
      return {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'New password must be different from your current password.',
      };
    }

    await new Promise((resolve) => setTimeout(resolve, 400));

    return {
      ok: false,
      code: 'BACKEND_UNAVAILABLE',
      message:
        'Password update requires a live backend connection. This action will be enabled once the Merkato Fund API is connected.',
    };
  }

  async logout(): Promise<void> {
    if (!this.client) return;
    const { error } = await this.client.auth.signOut({ scope: 'local' });
    if (error) throw error;
  }
}

function toSupabasePhone(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.startsWith('251')) return `+${digits}`;
  if (digits.length === 10 && digits.startsWith('0')) return `+251${digits.slice(1)}`;
  if (digits.length === 9) return `+251${digits}`;
  return rawPhone.trim();
}

export function createAuthService(client: SupabaseClient | null, configurationError: string | null = null): IAuthService {
  return new AuthService(client, configurationError);
}

export const authService: IAuthService = createAuthService(supabase, supabaseConfigurationError);
