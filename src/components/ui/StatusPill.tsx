import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { radii,spacing,typography,fontFamilies,useTheme } from '@/src/theme/tokens';
export type PillStatus='active'|'completed'|'won'|'verified'|'registered'|'pending'|'pending_verification'|'pending_review'|'not_registered'|'expired'|'failed'|'info'|'unconnected'|'unknown';
export function StatusPill({status,label,size='medium',style}:{status:PillStatus;label?:string;size?:'small'|'medium';style?:ViewStyle}){
 const {theme}=useTheme(),small=size==='small';
 return <View style={[styles.wrap,small&&styles.small,{backgroundColor:theme.surfaceElevated,borderColor:theme.surfaceBorder},style]}><Text style={[styles.text,small&&styles.smallText,{color:theme.textSecondary}]}>{(label||status.replace(/_/g,' ')).toUpperCase()}</Text></View>
}
const styles=StyleSheet.create({wrap:{alignSelf:'flex-start',borderRadius:radii.full,borderWidth:1,paddingHorizontal:spacing.sm+2,paddingVertical:spacing.xs},small:{paddingHorizontal:8,paddingVertical:2},text:{fontFamily:fontFamilies.sans,fontSize:11,fontWeight:typography.fontWeights.semibold,letterSpacing:.3},smallText:{fontSize:10}});

