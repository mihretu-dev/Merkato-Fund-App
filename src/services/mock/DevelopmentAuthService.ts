import { LoginCredentials, MemberProfile, ServiceActionResult } from '@/src/domain/types';
import { SAMPLE_MEMBER_PROFILE } from '@/src/services/mock/sampleData';
import { canUseDemoAuth } from '@/src/config/demoAuth';

export const DEVELOPMENT_SAMPLE_CREDENTIALS = { phoneNumber: '0911 123 456', password: 'Merkato123' } as const;
function normalizedPhone(phoneNumber: string): string {
  const digits = phoneNumber.replace(/\D/g, '');
  if (digits.startsWith('251') && digits.length === 12) return `0${digits.slice(3)}`;
  if (digits.length === 9 && /^[79]/.test(digits)) return `0${digits}`;
  return digits;
}
export function targetsDevelopmentSampleAccount(phoneNumber: string): boolean {
  return normalizedPhone(phoneNumber) === normalizedPhone(DEVELOPMENT_SAMPLE_CREDENTIALS.phoneNumber);
}
export interface IDevelopmentAuthService { login(credentials: LoginCredentials): Promise<ServiceActionResult<MemberProfile>>; }
class DevelopmentAuthService implements IDevelopmentAuthService {
  async login(credentials: LoginCredentials): Promise<ServiceActionResult<MemberProfile>> {
    if (!canUseDemoAuth()) return { ok: false, code: 'INVALID_CREDENTIALS', message: 'The development sample account is available only in development or preview builds.' };
    const correctPhone = targetsDevelopmentSampleAccount(credentials.phoneNumber);
    const correctPassword = credentials.password === DEVELOPMENT_SAMPLE_CREDENTIALS.password;
    if (!correctPhone || !correctPassword) return { ok: false, code: 'INVALID_CREDENTIALS', message: 'The development sample phone number or password is incorrect.' };
    return { ok: true, code: 'OK', message: 'Development sample account signed in.', data: { ...SAMPLE_MEMBER_PROFILE } };
  }
}
export const developmentAuthService: IDevelopmentAuthService = new DevelopmentAuthService();
