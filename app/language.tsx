import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import {useRouter} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {SymbolView} from 'expo-symbols';
import {useLanguageStore} from '@/src/stores/useLanguageStore';
import {AppLanguage} from '@/src/i18n/translations';
const options:{id:AppLanguage;name:string;native:string}[]=[{id:'en',name:'English',native:'English'},{id:'am',name:'Amharic',native:'አማርኛ'},{id:'om',name:'Afan Oromo',native:'Afaan Oromoo'},{id:'ti',name:'Tigrinya',native:'ትግርኛ'}];
export default function Language(){const r=useRouter(),insets=useSafeAreaInsets(),language=useLanguageStore(s=>s.language),set=useLanguageStore(s=>s.setLanguage);return <View style={[s.page,{paddingTop:insets.top+10}]}><TouchableOpacity style={s.back} onPress={()=>r.back()}><SymbolView name={{ios:'chevron.left',android:'arrow_back',web:'arrow_back'}} tintColor="#EAB308" size={21}/><Text style={s.title}>Language</Text></TouchableOpacity><View style={s.list}>{options.map(o=><TouchableOpacity key={o.id} style={s.row} onPress={()=>set(o.id)}><View style={{flex:1}}><Text style={s.name}>{o.name}</Text><Text style={s.native}>{o.native}</Text></View>{language===o.id?<SymbolView name={{ios:'checkmark.circle.fill',android:'check_circle',web:'check_circle'}} tintColor="#EAB308" size={20}/>:<View style={s.radio}/>}</TouchableOpacity>)}</View></View>}
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#fff',paddingHorizontal:18},back:{height:52,flexDirection:'row',alignItems:'center',gap:15},title:{fontSize:18,fontWeight:'700',color:'#0A0A0A'},list:{marginTop:20,borderTopWidth:1,borderColor:'#E8D189'},row:{minHeight:68,borderBottomWidth:1,borderColor:'#E8D189',flexDirection:'row',alignItems:'center',paddingHorizontal:10},name:{fontSize:14,fontWeight:'600',color:'#0A0A0A'},native:{fontSize:12,color:'#666666',marginTop:3},radio:{height:18,width:18,borderRadius:10,borderWidth:1,borderColor:'#666666'}});

