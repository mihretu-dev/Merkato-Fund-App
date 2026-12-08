import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { WalletHealthLevel } from '@/src/domain/calculations/walletHealth';
import { fontFamilies, radii, spacing, typography } from '@/src/theme/tokens';
const meta: Record<WalletHealthLevel,{label:string;color:string;bg:string;dot:string}> = {
 green:{label:'Healthy',color:'#166534',bg:'#F0FDF4',dot:'#15803D'},
 yellow:{label:'Low balance',color:'#854D0E',bg:'#FEFCE8',dot:'#EAB308'},
 red:{label:'Draw paused',color:'#991B1B',bg:'#FEF2F2',dot:'#B91C1C'}
};
export function WalletHealthIndicator({level}:{level:WalletHealthLevel}) {
 const item=meta[level];
 return <View accessibilityLabel={'Wallet health: '+item.label} style={[styles.wrap,{backgroundColor:item.bg,borderColor:item.color}]}>
  <View style={[styles.dot,{backgroundColor:item.dot}]} /><Text style={[styles.text,{color:item.color}]}>{item.label}</Text>
 </View>;
}
const styles=StyleSheet.create({wrap:{alignSelf:'flex-start',flexDirection:'row',alignItems:'center',gap:spacing.xs,borderWidth:1,borderRadius:radii.full,paddingHorizontal:spacing.md,paddingVertical:spacing.xs},dot:{width:8,height:8,borderRadius:4},text:{fontFamily:fontFamilies.sans,fontSize:typography.fontSizes.xs,fontWeight:typography.fontWeights.bold}});

