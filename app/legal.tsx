import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import {useRouter,useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {SymbolView} from 'expo-symbols';
export default function Legal(){const r=useRouter(),insets=useSafeAreaInsets();const {doc}=useLocalSearchParams<{doc?:string}>();return <View style={[s.page,{paddingTop:insets.top}]}><TouchableOpacity onPress={()=>r.back()} style={s.back}><SymbolView name={{ios:'chevron.left',android:'arrow_back',web:'arrow_back'}} tintColor="#3B211D" size={20}/></TouchableOpacity><Text style={s.site}>Merkato Fund - Landing Page</Text><Text style={s.coming}>Coming soon...</Text><Text style={s.type}>{doc==='faq'?'':doc||''}</Text></View>}
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#fff'},back:{height:48,justifyContent:'center',paddingHorizontal:17},site:{fontSize:11,color:'#0A0A0A',marginLeft:17,marginTop:7},coming:{fontSize:12,color:'#333',marginLeft:17,marginTop:15},type:{fontSize:1,color:'#fff'}});

