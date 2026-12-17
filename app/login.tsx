import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import { LocalizedTextInput as TextInput } from '@/src/i18n/LocalizedText';
import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';
import { AppButton, MerkatoLogo, NoticeBanner } from '@/src/components/ui';
import { useAuthStore } from '@/src/stores/useAuthStore';
import { validateEthiopianPhone } from '@/src/services/api/authService';
import { fontFamilies, radii, spacing, useTheme } from '@/src/theme/tokens';
import * as LocalAuthentication from 'expo-local-authentication';
import { readLocalPreference } from '@/src/services/localPreferences';

export default function LoginScreen() {
  const router=useRouter(), insets=useSafeAreaInsets(), {theme,colors}=useTheme();
  const attemptLogin=useAuthStore(s=>s.attemptLogin), unlockPersistedSession=useAuthStore(s=>s.unlockPersistedSession), isLoading=useAuthStore(s=>s.isLoading), authError=useAuthStore(s=>s.authError), clearAuthError=useAuthStore(s=>s.clearAuthError);
  const [phone,setPhone]=useState(''),[password,setPassword]=useState(''),[show,setShow]=useState(false),[error,setError]=useState('');
  const [fingerprintReady,setFingerprintReady]=useState(false),[fingerprintLoading,setFingerprintLoading]=useState(false);
  useEffect(()=>{let active=true;void Promise.all([readLocalPreference('fingerprintEnabled'),LocalAuthentication.hasHardwareAsync(),LocalAuthentication.isEnrolledAsync()]).then(([enabled,hardware,enrolled])=>{if(active)setFingerprintReady(enabled==='true'&&hardware&&enrolled)}).catch(()=>{if(active)setFingerprintReady(false)});return()=>{active=false}},[]);
  const signIn=async()=>{clearAuthError();const invalid=validateEthiopianPhone(phone)||(!password.trim()?'Enter your password.':'');if(invalid){setError(invalid);return}setError('');const result=await attemptLogin({phoneNumber:phone.trim(),password});if(result.ok)router.replace('/(tabs)')};
  const signInWithFingerprint=async()=>{if(fingerprintLoading)return;setFingerprintLoading(true);setError('');clearAuthError();try{const result=await LocalAuthentication.authenticateAsync({promptMessage:'Login with Fingerprint',cancelLabel:'Cancel',disableDeviceFallback:true});if(result.success){const unlocked=await unlockPersistedSession();if(unlocked)router.replace('/(tabs)');else{setError(useAuthStore.getState().authError??'No valid saved sign-in session was found. Sign in with your phone number and password.');clearAuthError()}}else if(result.error!=='user_cancel'&&result.error!=='system_cancel')setError('Fingerprint verification failed. Try again or sign in with your phone number and password.')}catch{setError('Fingerprint verification is unavailable. Sign in with your phone number and password.')}finally{setFingerprintLoading(false)}};
  const field={backgroundColor:'#FFFFFF',borderColor:'#EAB308',color:theme.textPrimary};
  return <KeyboardAvoidingView style={[styles.screen,{backgroundColor:'#fff'}]} behavior={Platform.OS==='ios'?'padding':'height'} keyboardVerticalOffset={insets.top}><ScrollView contentContainerStyle={[styles.content,{paddingTop:Math.max(insets.top,22),paddingBottom:Math.max(insets.bottom,24)}]} keyboardDismissMode={Platform.OS==='ios'?'interactive':'on-drag'} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
    <View style={styles.brand}><MerkatoLogo size={205} rounded={false} showBorder={false}/></View>
    {authError?<NoticeBanner tone="warning" title="Sign-in unavailable" message={authError} style={{marginBottom:10}}/>:null}
    <View style={[styles.input,field]}><SymbolView name={{ios:'phone',android:'call',web:'call'}} tintColor="#EAB308" size={18}/><TextInput value={phone} onChangeText={setPhone} placeholder="Phone Number" placeholderTextColor="#666666" keyboardType="phone-pad" style={styles.entry} accessibilityLabel="Phone Number"/></View>
    <View style={[styles.input,field]}><SymbolView name={{ios:'lock',android:'lock',web:'lock'}} tintColor="#EAB308" size={18}/><TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor="#666666" secureTextEntry={!show} style={styles.entry} accessibilityLabel="Password"/><TouchableOpacity onPress={()=>setShow(!show)} accessibilityRole="button"><SymbolView name={{ios:show?'eye':'eye.slash',android:show?'visibility':'visibility_off',web:show?'visibility':'visibility_off'}} tintColor="#EAB308" size={19}/></TouchableOpacity></View>
    {error?<Text style={styles.error}>{error}</Text>:null}
    <TouchableOpacity style={styles.forgot} onPress={()=>router.push('/forgot-password')}><Text style={styles.link}>Forgot Password?</Text></TouchableOpacity>
    <AppButton title="Login" onPress={signIn} loading={isLoading} style={styles.login} textStyle={{color:'#000000'}}/>
    {fingerprintReady?<><View style={styles.separator}><View style={styles.separatorLine}/><Text style={styles.separatorText}>OR</Text><View style={styles.separatorLine}/></View><TouchableOpacity accessibilityRole="button" accessibilityLabel="Login with Fingerprint" style={styles.fingerprintButton} onPress={signInWithFingerprint} disabled={fingerprintLoading}><SymbolView name={{ios:'touchid',android:'fingerprint',web:'fingerprint'}} tintColor="#EAB308" size={28}/><Text style={styles.fingerprintText}>{fingerprintLoading?'Verifying…':'Login with Fingerprint'}</Text></TouchableOpacity></>:null}
  </ScrollView></KeyboardAvoidingView>;
}
const styles=StyleSheet.create({screen:{flex:1},content:{flexGrow:1,paddingHorizontal:24,justifyContent:'center'},brand:{alignItems:'center',marginBottom:22},input:{height:52,borderWidth:1,borderRadius:13,paddingHorizontal:14,flexDirection:'row',alignItems:'center',gap:12,marginBottom:10},entry:{flex:1,height:'100%',fontFamily:fontFamilies.sans,fontSize:14,color:'#000000'},forgot:{alignSelf:'flex-end',paddingVertical:8},link:{fontFamily:fontFamilies.sans,fontSize:12,color:'#000000'},login:{backgroundColor:'transparent',borderRadius:12,marginTop:6},error:{fontFamily:fontFamilies.sans,fontSize:12,color:'#000000'},separator:{flexDirection:'row',alignItems:'center',gap:12,marginVertical:14},separatorLine:{height:1,backgroundColor:'#EAB308',flex:1},separatorText:{fontFamily:fontFamilies.sans,fontSize:13,fontWeight:'700',color:'#000000'},fingerprintButton:{height:58,borderWidth:1,borderColor:'#EAB308',borderRadius:13,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:12},fingerprintText:{fontFamily:fontFamilies.sans,fontSize:15,fontWeight:'700',color:'#000000'}});




