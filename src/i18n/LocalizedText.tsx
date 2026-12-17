import React, { ReactNode } from 'react';
import { StyleSheet, Text as NativeText, TextInput as NativeTextInput, TextProps, TextInputProps, TextStyle } from 'react-native';
import { AppLanguage } from '@/src/i18n/translations';
import { translateCopy } from '@/src/i18n/copy';
import { useLanguageStore } from '@/src/stores/useLanguageStore';
import { fontFamilies } from '@/src/theme/tokens';

function localized(node: ReactNode, language: AppLanguage): ReactNode {
  if (typeof node === 'string') return translateCopy(node, language);
  if (Array.isArray(node)) return node.map((child) => localized(child, language));
  return node;
}

function referenceTextStyle(style: TextProps['style'] | TextInputProps['style']): TextStyle {
  const current = StyleSheet.flatten(style) ?? {};
  return {
    ...current,
    color: '#000000',
    fontFamily: fontFamilies.sans,
    fontWeight: '700',
    fontSize: (current.fontSize ?? 14) + 2,
    lineHeight: current.lineHeight === undefined ? undefined : current.lineHeight + 2,
  };
}

export function LocalizedText({ children, accessibilityLabel, accessibilityHint, ...props }: TextProps) {
  const language=useLanguageStore(s=>s.language);
  return <NativeText {...props} style={referenceTextStyle(props.style)} accessibilityLabel={accessibilityLabel ? translateCopy(accessibilityLabel,language) : undefined} accessibilityHint={accessibilityHint ? translateCopy(accessibilityHint,language) : undefined}>{localized(children,language)}</NativeText>;
}
export function LocalizedTextInput({ placeholder, accessibilityLabel, accessibilityHint, ...props }: TextInputProps) {
  const language=useLanguageStore(s=>s.language);
  return <NativeTextInput {...props} style={referenceTextStyle(props.style)} placeholder={placeholder ? translateCopy(placeholder,language) : undefined} accessibilityLabel={accessibilityLabel ? translateCopy(accessibilityLabel,language) : undefined} accessibilityHint={accessibilityHint ? translateCopy(accessibilityHint,language) : undefined} />;
}
