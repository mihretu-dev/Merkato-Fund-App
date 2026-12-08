/** Empty backend-independent state. No member, payment, ticket, or winner records are seeded. */
import { DepositRecord, DrawerRegistration, LegalFaqItem, MemberNotification, MemberProfile, MemberTicket, WalletSummary, WinnerRecord } from '@/src/domain/types';
import { DepositProviderOption } from '@/src/services/interfaces/IMemberService';

export const SAMPLE_MEMBER_PROFILE: MemberProfile = {
  id: '', memberCode: '', fullName: '', phoneNumber: '', email: '', address: '', city: '',
  activeMemberCount: 0, joinedDate: '', membershipDaysRemaining: 0, membershipCycleDays: 0,
  contributionProgressCount: 0, contributionTargetCount: 0,
};
export const SAMPLE_WALLET_SUMMARY: WalletSummary = {
  availableBalanceETB: 0, totalContributedETB: 0, pendingDepositsETB: 0, dailyContributionETB: 0,
  upcomingWinningAmountETB: 0, lastUpdatedLabel: 'Unavailable until connected',
};
export const SAMPLE_DEPOSITS: DepositRecord[] = [];
export const SAMPLE_TICKETS: MemberTicket[] = [];
export const SAMPLE_WINNERS: WinnerRecord[] = [];
export const SAMPLE_NOTIFICATIONS: MemberNotification[] = [];
export const SAMPLE_DRAWER_REGISTRATION: DrawerRegistration = {
  id: '', status: 'unknown', drawerGroupName: '', cycleLabel: '', seatNumber: '', registeredDate: '',
  assignedBranch: '', statusSummary: '',
};
export const PAYMENT_PROVIDERS: DepositProviderOption[] = [];
export const PLACEHOLDER_LEGAL_CONTENT = {
  terms: { title: 'Terms and Conditions', updatedAt: '', sections: [] },
  privacy: { title: 'Privacy Policy', updatedAt: '', sections: [] },
  rules: { title: 'Rules and Regulations', updatedAt: '', sections: [] },
  agreement: { title: 'Binding Equb Agreement', updatedAt: '', sections: [] },
};
export const PLACEHOLDER_FAQ_ITEMS: LegalFaqItem[] = [];
