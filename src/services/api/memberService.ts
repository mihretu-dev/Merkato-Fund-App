/**
 * Merkato Fund — Member Service (Sample Data + Backend-Ready Adapter)
 *
 * Supplies organized sample data for UI rendering and honestly reports
 * backend-unavailable status for server-dependent mutations.
 */

import {
  IMemberService,
  MemberDashboardSnapshot,
  UpdateProfilePayload,
  DepositProviderOption,
} from '@/src/services/interfaces/IMemberService';
import { DepositProvider, MemberProfile, ServiceActionResult } from '@/src/domain/types';
import {
  SAMPLE_DEPOSITS,
  SAMPLE_DRAWER_REGISTRATION,
  SAMPLE_MEMBER_PROFILE,
  SAMPLE_NOTIFICATIONS,
  SAMPLE_TICKETS,
  SAMPLE_WALLET_SUMMARY,
  SAMPLE_WINNERS,
  PAYMENT_PROVIDERS,
} from '@/src/services/mock/sampleData';

class MemberService implements IMemberService {
  async getDepositProviders(): Promise<DepositProviderOption[]> {
    return PAYMENT_PROVIDERS.map((provider) => ({ ...provider, instructions: ['Approved payment instructions will appear here when payment processing is configured.'] }));
  }
  async getMemberSnapshot(): Promise<MemberDashboardSnapshot> {
    return {
      profile: { ...SAMPLE_MEMBER_PROFILE },
      wallet: { ...SAMPLE_WALLET_SUMMARY },
      deposits: SAMPLE_DEPOSITS.map((d) => ({ ...d })),
      tickets: SAMPLE_TICKETS.map((t) => ({ ...t })),
      winners: SAMPLE_WINNERS.map((w) => ({ ...w })),
      notifications: SAMPLE_NOTIFICATIONS.map((n) => ({ ...n })),
      drawerRegistration: { ...SAMPLE_DRAWER_REGISTRATION },
    };
  }

  async submitDepositRequest(
    amountETB: number,
    provider: DepositProvider
  ): Promise<ServiceActionResult> {
    if (!Number.isFinite(amountETB) || amountETB <= 0) {
      return {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please enter a valid deposit amount greater than 0 ETB.',
      };
    }
    if (amountETB < 50) {
      return {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Minimum deposit amount is 50 ETB.',
      };
    }

    await new Promise((resolve) => setTimeout(resolve, 400));

    const providerLabel =
      ({ cbe: 'CBE', telebirr: 'Telebirr', awash_bank: 'Awash Bank', abyssinia_bank: 'Bank of Abyssinia', dashen_bank: 'Dashen Bank' } as const)[provider];

    return {
      ok: false,
      code: 'BACKEND_UNAVAILABLE',
      message: `${providerLabel} payment gateway is not connected yet. No money was charged and no transaction was created.`,
    };
  }

  async updateProfile(
    payload: UpdateProfilePayload
  ): Promise<ServiceActionResult<MemberProfile>> {
    if (!payload.fullName.trim()) {
      return {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Full name cannot be empty.',
      };
    }
    if (!payload.city.trim()) {
      return {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'City / area cannot be empty.',
      };
    }

    await new Promise((resolve) => setTimeout(resolve, 400));

    return {
      ok: false,
      code: 'BACKEND_UNAVAILABLE',
      message:
        'Profile updates require a live backend connection. Your changes were not saved to a server.',
    };
  }
}

export const memberService: IMemberService = new MemberService();
