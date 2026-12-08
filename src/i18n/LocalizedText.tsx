import React, { ReactNode } from 'react';
import { Text as NativeText, TextInput as NativeTextInput, TextProps, TextInputProps } from 'react-native';
import { AppLanguage } from '@/src/i18n/translations';
import { translateCopy } from '@/src/i18n/copy';
import { useLanguageStore } from '@/src/stores/useLanguageStore';

function localized(node: ReactNode, language: AppLanguage): ReactNode {
  if (typeof node === 'string') return translateCopy(node, language);
  if (Array.isArray(node)) return node.map((child) => localized(child, language));
  return node;
}
export function LocalizedText({ children, accessibilityLabel, accessibilityHint, ...props }: TextProps) {
  const language=useLanguageStore(s=>s.language);
  return <NativeText {...props} accessibilityLabel={accessibilityLabel ? translateCopy(accessibilityLabel,language) : undefined} accessibilityHint={accessibilityHint ? translateCopy(accessibilityHint,language) : undefined}>{localized(children,language)}</NativeText>;
}
export function LocalizedTextInput({ placeholder, accessibilityLabel, accessibilityHint, ...props }: TextInputProps) {
  const language=useLanguageStore(s=>s.language);
  return <NativeTextInput {...props} placeholder={placeholder ? translateCopy(placeholder,language) : undefined} accessibilityLabel={accessibilityLabel ? translateCopy(accessibilityLabel,language) : undefined} accessibilityHint={accessibilityHint ? translateCopy(accessibilityHint,language) : undefined} />;
}
