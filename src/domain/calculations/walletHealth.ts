export type WalletHealthLevel = 'green' | 'yellow' | 'red';
export interface WalletHealth {
  level: WalletHealthLevel;
  balanceETB: number;
  prepaidDays: number;
  isDrawEligible: boolean;
}
export const DAILY_CONTRIBUTION_ETB = 50;

/** Wallet coverage and draw eligibility derived from the current balance only. */
export function calculateWalletHealth(balanceETB: number): WalletHealth {
  const safeBalance = Number.isFinite(balanceETB) ? Math.max(0, balanceETB) : 0;
  const level: WalletHealthLevel = safeBalance > 750 ? 'green' : safeBalance >= 500 ? 'yellow' : 'red';
  return {
    level,
    balanceETB: safeBalance,
    prepaidDays: safeBalance / DAILY_CONTRIBUTION_ETB,
    isDrawEligible: level !== 'red',
  };
}
