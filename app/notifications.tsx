import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import {useRouter} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {SymbolView} from 'expo-symbols';
export default function Notifications(){const r=useRouter(),insets=useSafeAreaInsets();return <View style={[s.page,{paddingTop:insets.top}]}><View style={s.header}><TouchableOpacity onPress={()=>r.back()}><SymbolView name={{ios:'chevron.left',android:'arrow_back',web:'arrow_back'}} tintColor="#EAB308" size={20}/></TouchableOpacity><Text style={s.title}>Notifications</Text><View style={{width:20}}/></View><View style={s.empty}><View style={s.icon}><SymbolView name={{ios:'bell.slash',android:'notifications_off',web:'notifications_off'}} tintColor="#666666" size={31}/></View><Text style={s.emptyTitle}>No notifications yet</Text><Text style={s.copy}>You’re all caught up.</Text></View></View>}
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#fff'},header:{height:52,paddingHorizontal:18,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},title:{fontWeight:'700',fontSize:17,color:'#000000'},empty:{flex:1,alignItems:'center',justifyContent:'center',paddingBottom:40},icon:{width:68,height:68,borderRadius:38,backgroundColor:'#FFFFFF',alignItems:'center',justifyContent:'center'},emptyTitle:{fontSize:15,fontWeight:'700',color:'#000000',marginTop:13},copy:{fontSize:12,color:'#000000',marginTop:5}});

