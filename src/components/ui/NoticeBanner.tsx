import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { fontFamilies,radii,spacing,typography,useTheme } from '@/src/theme/tokens';
interface NoticeBannerProps{title?:string;message:string;tone?:'info'|'warning'|'error'|'success';style?:ViewStyle}
export function NoticeBanner({title,message,tone='info',style}:NoticeBannerProps){
 const {theme}=useTheme();
 const mark=tone==='error'?'!':tone==='warning'?'!':tone==='success'?'✓':'i';
 return <View style={[styles.wrap,{backgroundColor:theme.surfaceElevated,borderColor:theme.surfaceBorder},style]} accessibilityRole="text">
  <Text style={[styles.mark,{color:theme.textPrimary}]}>{mark}</Text><View style={styles.textCol}>{title?<Text style={[styles.title,{color:theme.textPrimary}]}>{title}</Text>:null}<Text style={[styles.message,{color:theme.textSecondary}]}>{message}</Text></View>
 </View>
}
const styles=StyleSheet.create({wrap:{flexDirection:'row',alignItems:'flex-start',borderRadius:radii.md,borderWidth:1,paddingHorizontal:spacing.md,paddingVertical:spacing.md,gap:spacing.sm},mark:{fontSize:15,fontWeight:'700'},textCol:{flex:1},title:{fontFamily:fontFamilies.sans,fontSize:typography.fontSizes.xs,fontWeight:typography.fontWeights.bold,marginBottom:2},message:{fontFamily:fontFamilies.sans,fontSize:typography.fontSizes.xs,lineHeight:18}});

