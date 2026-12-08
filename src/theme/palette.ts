import { Platform } from 'react-native';

export const colors = {
  primary: '#3B211D',
  secondary: '#EAB308',
  primaryDark: '#2A1714',
  primaryLight: '#FACC15',
  primarySoft: 'rgba(59,33,29,0.10)',
  accentGold: '#EAB308',
  accentGoldLight: '#FACC15',
  dashenBank: '#3B211D',
  telebirr: '#3B211D',
  cbe: '#3B211D',
  light: {
    primary: '#3B211D', secondary: '#EAB308', primaryDark: '#2A1714', primaryLight: '#FACC15',
    background: '#FFFFFF', surface: '#FFFFFF', surfaceElevated: '#FBF7F0', surfaceBorder: '#E8DFD5',
    surfaceBorderFocused: '#EAB308', textPrimary: '#0A0A0A', textSecondary: '#51413D', textMuted: '#857A75',
    divider: '#E8DFD5', card: '#FFFFFF',
  },
  dark: {
    primary: '#FACC15', secondary: '#EAB308', primaryDark: '#A87900', primaryLight: '#FACC15',
    background: '#2A1714', surface: '#3B211D', surfaceElevated: '#4B302B', surfaceBorder: '#6A514C',
    surfaceBorderFocused: '#FACC15', textPrimary: '#FFFFFF', textSecondary: '#D4D4D4', textMuted: '#A3A3A3',
    divider: '#404040', card: '#171717',
  },
  // Status colors are neutral. Green, yellow and red are owned by WalletHealthIndicator.
  status: {
    healthy: '#44403C', healthyBg: '#F5F5F4', caution: '#44403C', cautionBg: '#F5F5F4',
    critical: '#0A0A0A', criticalBg: '#F5F5F4', info: '#44403C', infoBg: '#F5F5F4',
    neutral: '#78716C', neutralBg: '#F5F5F4',
  },
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32, huge: 40 } as const;
export const radii = { xs: 4, sm: 8, md: 12, lg: 14, xl: 18, full: 9999 } as const;
export const fontFamilies = {
  sans: Platform.select({ web: "'Noto Sans Ethiopic', 'Abyssinica SIL', 'Ebrima', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", ios: 'System', android: 'sans-serif', default: 'sans-serif' }),
  mono: Platform.select({ web: "'JetBrains Mono', 'SF Mono', Consolas, Menlo, monospace", ios: 'Menlo', android: 'monospace', default: 'monospace' }),
};
export const typography = {
  fontSizes: { xs: 12, sm: 14, md: 16, lg: 18, xl: 22, xxl: 26, display: 32 },
  lineHeights: { xs: 18, sm: 20, md: 24, lg: 26, xl: 30, xxl: 34, display: 40 },
  fontWeights: { regular: '400' as const, medium: '500' as const, semibold: '600' as const, bold: '700' as const, heavy: '800' as const },
} as const;
export const layout = { minTouchTarget: 48, cardPadding: 16, screenPadding: 20 } as const;
