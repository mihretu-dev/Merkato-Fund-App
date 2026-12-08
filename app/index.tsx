import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React,{useEffect} from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import {useRouter} from 'expo-router';
import {MerkatoLogo} from '@/src/components/ui';
import {hasCompletedOnboarding} from '@/src/services/onboardingPersistence';

export default function Entry(){const router=useRouter();useEffect(()=>{let live=true;void hasCompletedOnboarding().then(done=>{if(live)router.replace((done?'/login':'/onboarding') as never)});return()=>{live=false}},[router]);return <View style={s.page}><MerkatoLogo size={220} rounded={false} showBorder={false}/><ActivityIndicator color="#EAB308" style={{marginTop:22}}/><Text style={s.copy}>Initializing…</Text></View>}
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#3B211D',alignItems:'center',justifyContent:'center'},copy:{fontSize:20,color:'#fff',marginTop:12}});


