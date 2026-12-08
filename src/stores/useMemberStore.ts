/**
 * Merkato Fund — Member Application State Store
 *
 * Hydrates member UI state from the service layer (`memberService`)
 * and handles client-side UI preferences (balance visibility, notification read state).
 */

import { create } from 'zustand';
import {
  DepositRecord,
  DrawerRegistration,
  MemberNotification,
  MemberProfile,
  MemberTicket,
  WalletSummary,
  WinnerRecord,
} from '@/src/domain/types';
import { memberService } from '@/src/services/api/memberService';
import {
  SAMPLE_DEPOSITS,
  SAMPLE_DRAWER_REGISTRATION,
  SAMPLE_MEMBER_PROFILE,
  SAMPLE_NOTIFICATIONS,
  SAMPLE_TICKETS,
  SAMPLE_WALLET_SUMMARY,
  SAMPLE_WINNERS,
} from '@/src/services/mock/sampleData';

interface MemberState {
  profile: MemberProfile;
  wallet: WalletSummary;
  deposits: DepositRecord[];
  tickets: MemberTicket[];
  winners: WinnerRecord[];
  notifications: MemberNotification[];
  drawerRegistration: DrawerRegistration;
  isBalanceHidden: boolean;
  isLoading: boolean;

  // Actions
  loadSnapshot: () => Promise<void>;
  toggleBalanceVisibility: () => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  dismissNotification: (id: string) => void;
  clearAllNotifications: () => void;
}

export const useMemberStore = create<MemberState>((set) => ({
  profile: { ...SAMPLE_MEMBER_PROFILE },
  wallet: { ...SAMPLE_WALLET_SUMMARY },
  deposits: SAMPLE_DEPOSITS,
  tickets: SAMPLE_TICKETS,
  winners: SAMPLE_WINNERS,
  notifications: SAMPLE_NOTIFICATIONS,
  drawerRegistration: { ...SAMPLE_DRAWER_REGISTRATION },
  isBalanceHidden: false,
  isLoading: false,

  loadSnapshot: async () => {
    set({ isLoading: true });
    try {
      const snapshot = await memberService.getMemberSnapshot();
      set({
        profile: snapshot.profile,
        wallet: snapshot.wallet,
        deposits: snapshot.deposits,
        tickets: snapshot.tickets,
        winners: snapshot.winners,
        notifications: snapshot.notifications,
        drawerRegistration: snapshot.drawerRegistration,
        isLoading: false,
      });
    } catch {
      set({ isLoading: false });
    }
  },

  toggleBalanceVisibility: () => {
    set((state) => ({ isBalanceHidden: !state.isBalanceHidden }));
  },

  markNotificationRead: (id: string) => {
    set((state) => ({
      notifications: state.notifications.map((item) =>
        item.id === id ? { ...item, isRead: true } : item
      ),
    }));
  },

  markAllNotificationsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((item) => ({ ...item, isRead: true })),
    }));
  },

  dismissNotification: (id: string) => {
    set((state) => ({
      notifications: state.notifications.filter((item) => item.id !== id),
    }));
  },

  clearAllNotifications: () => {
    set({ notifications: [] });
  },
}));
