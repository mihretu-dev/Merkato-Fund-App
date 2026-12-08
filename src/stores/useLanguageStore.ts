import { create } from 'zustand';
import { Platform } from 'react-native';
import { AppLanguage } from '@/src/i18n/translations';
interface LanguageState { language: AppLanguage; setLanguage: (language: AppLanguage) => void; hydrate: () => Promise<void> }
const key='merkato_app_language';
const isLanguage=(value:string|null):value is AppLanguage=>value==='en'||value==='am'||value==='om'||value==='ti';
async function persist(language:AppLanguage){try{if(Platform.OS==='web'){if(typeof localStorage!=='undefined')localStorage.setItem(key,language);return}const fs=await import('expo-file-system/legacy');if(fs.documentDirectory)await fs.writeAsStringAsync(fs.documentDirectory+'merkato-app-language.txt',language)}catch{}}
export const useLanguageStore=create<LanguageState>(set=>({
 language:(typeof localStorage!=='undefined'&&isLanguage(localStorage.getItem(key))?localStorage.getItem(key)!:'en') as AppLanguage,
 setLanguage:language=>{set({language});void persist(language)},
 hydrate:async()=>{try{let saved:string|null=null;if(Platform.OS==='web'){if(typeof localStorage!=='undefined')saved=localStorage.getItem(key)}else{const fs=await import('expo-file-system/legacy');if(fs.documentDirectory){const uri=fs.documentDirectory+'merkato-app-language.txt';if((await fs.getInfoAsync(uri)).exists)saved=await fs.readAsStringAsync(uri)}}if(isLanguage(saved))set({language:saved})}catch{/* Keep English if device storage is unavailable. */}}
}));
