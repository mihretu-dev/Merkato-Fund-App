/**
 * Merkato Fund — Member Mobile Application Domain Types
 *
 * Clean, backend-ready contracts separated from UI components and sample data.
 */

export type ISODateString = string;

export type DepositProvider = 'cbe' | 'telebirr' | 'awash_bank' | 'abyssinia_bank' | 'dashen_bank';

export type DepositStatus = 'completed' | 'pending_verification' | 'failed';

export type TicketStatus = 'active' | 'won' | 'expired';

export type NotificationCategory = 'draw' | 'deposit' | 'ticket' | 'account' | 'system';

export type DrawerRegistrationStatus = 'registered' | 'pending_review' | 'not_registered' | 'unknown';

export interface MemberProfile {
  id: string;
  memberCode: string;
  fullName: string;
  phoneNumber: string;
  email?: string;
  address?: string;
  city: string;
  activeMemberCount?: number;
  profilePhotoUri?: string;
  occupation?: string;
  joinedDate: ISODateString;
  membershipDaysRemaining: number;
  membershipCycleDays: number;
  contributionProgressCount: number;
  contributionTargetCount: number;
}

export interface WalletSummary {
  availableBalanceETB: number;
  totalContributedETB: number;
  pendingDepositsETB: number;
  dailyContributionETB: number;
  upcomingWinningAmountETB: number;
  lastUpdatedLabel: string;
}

export interface DepositRecord {
  id: string;
  amountETB: number;
  date: ISODateString;
  timeLabel: string;
  provider: DepositProvider;
  reference: string;
  status: DepositStatus;
}

export interface MemberTicket {
  id: string;
  ticketNumber: string;
  drawTitle: string;
  drawDate: ISODateString;
  drawTimeLabel: string;
  entryAmountETB: number;
  prizeAmountETB: number;
  status: TicketStatus;
  issuedDate: ISODateString;
  drawRoundCode: string;
  notes?: string;
}

export interface WinnerRecord {
  id: string;
  winnerName: string;
  city: string;
  ticketNumber: string;
  prizeAmountETB: number;
  drawDate: ISODateString;
  drawTitle: string;
  cycleDayNumber: number;
  pickerName?: string;
  isToday: boolean;
}

export interface MemberNotification {
  id: string;
  title: string;
  summary: string;
  body: string;
  category: NotificationCategory;
  timestampLabel: string;
  isRead: boolean;
}

export interface DrawerRegistration {
  id: string;
  status: DrawerRegistrationStatus;
  drawerGroupName: string;
  cycleLabel: string;
  seatNumber: string;
  registeredDate: ISODateString;
  assignedBranch: string;
  statusSummary: string;
}

export interface LoginCredentials {
  phoneNumber: string;
  password: string;
}

export interface ServiceActionResult<T = void> {
  ok: boolean;
  code?: 'VALIDATION_ERROR' | 'BACKEND_UNAVAILABLE' | 'INVALID_CREDENTIALS' | 'OK';
  message: string;
  data?: T;
}

export interface LegalFaqItem {
  id: string;
  question: string;
  answer: string;
}
