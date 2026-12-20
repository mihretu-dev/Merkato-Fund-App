import React, { ReactNode } from 'react';
import { Modal, ScrollView, StyleSheet, Text, type TextProps, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getPopupLayout } from '@/src/utils/popupLayout';
import { useTheme } from '@/src/theme/useTheme';
import { useLanguageStore } from '@/src/stores/useLanguageStore';
import { translateCopy } from '@/src/i18n/copy';

type PopupLayout = ReturnType<typeof getPopupLayout>;
export function ResponsivePopup({ visible, onClose, children }: {
  visible: boolean;
  onClose: () => void;
  children: (layout: PopupLayout) => ReactNode;
}) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const layout = getPopupLayout(width, height, insets.top, insets.bottom);
  return <Modal visible={visible} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
    <View style={[styles.overlay, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 12 }]}>
      <View style={[styles.panel, { width: layout.width, maxHeight: layout.maxHeight, backgroundColor: theme.surface }]}>
        <ScrollView bounces={false} showsVerticalScrollIndicator={false} style={styles.scroll}
          contentContainerStyle={{ paddingHorizontal: layout.padding, paddingTop: layout.padding + 24, paddingBottom: layout.padding, alignItems: 'center' }}>
          {children(layout)}
        </ScrollView>
      </View>
    </View>
  </Modal>;
}

export function PopupText({ children, onGold, style, ...props }: TextProps & { onGold?: boolean }) {
  const { theme } = useTheme();
  const language = useLanguageStore(s => s.language);
  return <Text {...props} style={[style, { color: onGold ? '#0A0A0A' : theme.textPrimary }]}>
    {typeof children === 'string' ? translateCopy(children, language) : children}
  </Text>;
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
  panel: { borderRadius: 24, overflow: 'hidden' },
  scroll: { flexGrow: 0, flexShrink: 1 },
});
