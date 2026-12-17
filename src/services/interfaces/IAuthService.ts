/**
 * Merkato Fund — Authentication Service Contract
 *
 * Designed for drop-in connection to the upcoming Merkato Fund backend API.
 * Members are registered by staff via the Admin Dashboard and receive
 * phone + password credentials.
 */

import type { Session } from '@supabase/supabase-js';
import { LoginCredentials, MemberProfile, ServiceActionResult } from '@/src/domain/types';

export interface IAuthService {
  login(credentials: LoginCredentials): Promise<ServiceActionResult<Session>>;
  getSession(): Promise<Session | null>;
  getValidatedSession(): Promise<Session | null>;
  getAccessToken(): Promise<string | null>;
  onAuthStateChange(callback: (session: Session | null) => void): { unsubscribe: () => void };
  requestPasswordReset(phoneNumber: string): Promise<ServiceActionResult>;
  verifyPasswordResetOtp(phoneNumber: string, otpCode: string, newPassword: string): Promise<ServiceActionResult>;
  changePassword(
    currentPassword: string,
    newPassword: string
  ): Promise<ServiceActionResult>;
  logout(): Promise<void>;
}
