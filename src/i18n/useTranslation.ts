import { TranslationKey, translations } from './translations';
import { useLanguageStore } from '@/src/stores/useLanguageStore';
export function useTranslation(){const language=useLanguageStore(s=>s.language);return{language,t:(key:TranslationKey)=>translations[language][key]}}
