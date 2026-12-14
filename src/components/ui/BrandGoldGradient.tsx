import React, { ReactNode } from 'react';
import { LinearGradient, LinearGradientProps } from 'expo-linear-gradient';
import { StyleProp, ViewStyle } from 'react-native';
import { colors } from '@/src/theme/tokens';

interface BrandGoldGradientProps {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  pointerEvents?: LinearGradientProps['pointerEvents'];
}

export function BrandGoldGradient({ children, style, pointerEvents }: BrandGoldGradientProps) {
  return (
    <LinearGradient
      colors={[...colors.goldGradient]}
      locations={[0, 0.52, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={style}
      pointerEvents={pointerEvents}
    >
      {children}
    </LinearGradient>
  );
}
