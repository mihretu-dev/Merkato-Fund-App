export const TERMS_VERSION = '1';

export const termsContent = {
  en: {
    title: 'Terms of Service',
    introduction: 'Welcome to Merkato Fund. By using our services, you agree to these terms. Please read them carefully.',
    sections: [
      { title: '1. Acceptance of Terms', body: 'By accessing and using Merkato Fund, you accept and agree to be bound by the terms and provision of this agreement.' },
      { title: '2. Use of Service', body: 'You agree to use the service only for lawful purposes and in accordance with these Terms. You are responsible for maintaining the confidentiality of your account.' },
      { title: '3. Financial Transactions', body: 'All deposits and withdrawals are subject to verification. We reserve the right to refuse or cancel transactions that we believe may be fraudulent or illegal.' },
      { title: '4. Privacy Policy', body: 'We collect and use your personal information in accordance with our Privacy Policy. Your data is encrypted and stored securely.' },
      { title: '5. Limitation of Liability', body: 'Merkato Fund shall not be liable for any indirect, incidental, special, consequential or punitive damages resulting from your use of the service.' },
      { title: '6. Changes to Terms', body: 'We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the new terms.' },
    ],
  },
  am: {
    title: 'የአገልግሎት ውሎች',
    introduction: 'እንኳን ወደ መርካቶ ፈንድ በደህና መጡ። አገልግሎቶቻችንን በመጠቀም በእነዚህ ውሎች ይስማማሉ። እባክዎ በጥንቃቄ ያንብቧቸው።',
    sections: [
      { title: '1. ውሎችን መቀበል', body: 'መርካቶ ፈንድን በመድረስና በመጠቀም የዚህን ስምምነት ውሎችና ድንጋጌዎች እንደሚቀበሉ እና እንደሚገዙላቸው ይስማማሉ።' },
      { title: '2. አገልግሎቱን መጠቀም', body: 'አገልግሎቱን ለሕጋዊ ዓላማዎች ብቻ እና በእነዚህ ውሎች መሠረት ለመጠቀም ይስማማሉ። የመለያዎን ሚስጥራዊነት የመጠበቅ ኃላፊነት አለብዎት።' },
      { title: '3. የገንዘብ ግብይቶች', body: 'ሁሉም ተቀማጮች እና ወጪዎች ማረጋገጫ ያስፈልጋቸዋል። በማጭበርበር የተፈጸሙ ወይም ሕገወጥ ሊሆኑ የሚችሉ ብለን የምናምንባቸውን ግብይቶች የመከልከል ወይም የመሰረዝ መብት አለን።' },
      { title: '4. የግላዊነት ፖሊሲ', body: 'የግል መረጃዎን በግላዊነት ፖሊሲያችን መሠረት እንሰበስባለን እና እንጠቀማለን። መረጃዎ በምስጠራ ተጠብቆ በደህንነት ይከማቻል።' },
      { title: '5. የኃላፊነት ገደብ', body: 'አገልግሎቱን በመጠቀምዎ ምክንያት ለሚደርሱ ማናቸውም ቀጥተኛ ያልሆኑ፣ ድንገተኛ፣ ልዩ፣ ተከታይ ወይም ቅጣታዊ ጉዳቶች መርካቶ ፈንድ ተጠያቂ አይሆንም።' },
      { title: '6. በውሎች ላይ የሚደረጉ ለውጦች', body: 'እነዚህን ውሎች በማንኛውም ጊዜ የመቀየር መብት አለን። ከለውጦች በኋላ አገልግሎቱን መጠቀም መቀጠል አዲሶቹን ውሎች መቀበልን ያመለክታል።' },
    ],
  },
} as const;

export function hasAcceptedCurrentTerms(version: string | null): boolean {
  return version === TERMS_VERSION;
}

export function canAcceptTerms(checked: boolean, saving: boolean): boolean {
  return checked && !saving;
}

export function resolveEntryDestination(input: {
  acceptedVersion: string | null;
  authenticated: boolean;
  onboardingComplete: boolean;
}): '/terms' | '/(tabs)' | '/login' | '/onboarding' {
  if (!hasAcceptedCurrentTerms(input.acceptedVersion)) return '/terms';
  if (input.authenticated) return '/(tabs)';
  return input.onboardingComplete ? '/login' : '/onboarding';
}

export interface TermsStorage {
  read: () => Promise<string | null>;
  write: (version: string) => Promise<void>;
}

export async function acceptTerms(storage: TermsStorage): Promise<string> {
  await storage.write(TERMS_VERSION);
  return TERMS_VERSION;
}
