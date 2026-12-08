/**
 * Merkato Fund — Member Data & Action Service Contract
 *
 * Separates UI and Zustand state from future REST/GraphQL backend integration.
 */

import {
  DepositProvider,
  DepositRecord,
  DrawerRegistration,
  MemberNotification,
  MemberProfile,
  MemberTicket,
  ServiceActionResult,
  WalletSummary,
  WinnerRecord,
} from '@/src/domain/types';

export interface MemberDashboardSnapshot {
  profile: MemberProfile;
  wallet: WalletSummary;
  deposits: DepositRecord[];
  tickets: MemberTicket[];
  winners: WinnerRecord[];
  notifications: MemberNotification[];
  drawerRegistration: DrawerRegistration;
}

export interface UpdateProfilePayload {
  fullName: string;
  city: string;
  occupation?: string;
}

export interface DepositProviderOption {
  id: DepositProvider; name: string; shortDesc: string; accentColor: string; instructions: string[];
}

export interface IMemberService {
  getDepositProviders(): Promise<DepositProviderOption[]>;
  getMemberSnapshot(): Promise<MemberDashboardSnapshot>;
  submitDepositRequest(
    amountETB: number,
    provider: DepositProvider
  ): Promise<ServiceActionResult>;
  updateProfile(payload: UpdateProfilePayload): Promise<ServiceActionResult<MemberProfile>>;
}
