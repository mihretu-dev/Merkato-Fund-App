import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React,{useState} from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import {SymbolView} from 'expo-symbols';
import {useRouter} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {markOnboardingComplete} from '@/src/services/onboardingPersistence';
import {BrandGoldGradient} from '@/src/components/ui/BrandGoldGradient';

const slides=[
 {title:'Reach your goals with ease',body:'Use Merkato Fund’s smart saving features to manage your future goals and needs.',icon:'hand.raised'},
 {title:'Together, we grow stronger',body:'Join a thriving community of savers and empower your financial future',icon:'bag'},
 {title:'Stay in the loop with Transparency',body:'Our app automates the rotation process, ensuring fair and hassle-free distributions.',icon:'dollarsign.circle'},
];
export default function Onboarding(){const [page,setPage]=useState(0);const router=useRouter(),insets=useSafeAreaInsets();const finish=async()=>{await markOnboardingComplete();router.replace('/login' as never)};const item=slides[page];return <View style={[s.page,{paddingTop:Math.max(insets.top,16),paddingBottom:Math.max(insets.bottom,20)}]}><TouchableOpacity style={s.skip} onPress={finish}><Text style={s.skipText}>Skip</Text></TouchableOpacity><View style={s.art}><View style={s.blobOne}/><View style={s.blobTwo}/><View style={s.artCard}><SymbolView name={{ios:item.icon,android:page===0?'volunteer_activism':page===1?'savings':'payments',web:page===0?'volunteer_activism':page===1?'savings':'payments'} as any} tintColor="#171312" size={118}/></View></View><View style={s.copy}><Text style={s.title}>{item.title}</Text><Text style={s.body}>{item.body}</Text></View><View style={s.bottom}><View style={s.dots}>{slides.map((_,i)=><View key={i} style={[s.dot,i===page&&s.dotActive]}/>)}</View><TouchableOpacity style={s.next} onPress={()=>page===2?void finish():setPage(page+1)}><BrandGoldGradient style={[StyleSheet.absoluteFill,{borderRadius:11}]} pointerEvents="none"/><Text style={s.nextText}>Next</Text></TouchableOpacity></View></View>}
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#fff',paddingHorizontal:25},skip:{alignSelf:'flex-end',height:36,minWidth:52,paddingHorizontal:14,borderRadius:20,borderWidth:1,borderColor:'#EAB308',backgroundColor:'#fff',alignItems:'center',justifyContent:'center'},skipText:{fontSize:14,color:'#000000'},art:{flex:1,alignItems:'center',justifyContent:'center',minHeight:280},blobOne:{position:'absolute',width:255,height:240,borderRadius:140,backgroundColor:'#FFF3BF',transform:[{rotate:'-16deg'}]},blobTwo:{position:'absolute',width:190,height:182,borderRadius:100,backgroundColor:'#FDE68A',right:'12%',top:'20%',opacity:.8},artCard:{width:215,height:200,alignItems:'center',justifyContent:'center'},copy:{alignItems:'center',paddingHorizontal:10,minHeight:140,justifyContent:'center'},title:{fontSize:29,fontWeight:'700',color:'#000000',textAlign:'center'},body:{fontSize:17,lineHeight:24,color:'#000000',textAlign:'center',marginTop:12},bottom:{gap:20,paddingBottom:8},dots:{flexDirection:'row',justifyContent:'center',gap:8},dot:{height:8,width:8,borderRadius:5,backgroundColor:'#E8D189'},dotActive:{width:22,backgroundColor:'#EAB308'},next:{height:47,borderRadius:11,backgroundColor:'transparent',alignItems:'center',justifyContent:'center',overflow:'hidden'},nextText:{color:'#000000',fontSize:15,fontWeight:'700'}});




