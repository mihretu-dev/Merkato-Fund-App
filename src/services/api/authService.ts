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
  async login(credentials: LoginCredentials): Promise<ServiceActionResult<MemberProfile>> {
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

    // Brief async delay for loading state feedback
    await new Promise((resolve) => setTimeout(resolve, 450));

    // Real backend authentication is not yet connected
    return {
      ok: false,
      code: 'BACKEND_UNAVAILABLE',
      message:
        'Authentication server is not connected yet. Staff-issued member login will activate once the Merkato Fund backend API is live.',
    };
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
    // Future: revoke refresh token on backend
    await Promise.resolve();
  }
}

export const authService: IAuthService = new AuthService();
