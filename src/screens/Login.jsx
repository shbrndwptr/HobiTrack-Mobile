import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableHighlight, TouchableOpacity,
  StyleSheet, ActivityIndicator, Keyboard, TouchableWithoutFeedback, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Eye, EyeOff } from 'lucide-react-native';
import { colors } from '../../assets/theme';
import { supabase } from '../libs/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isLoginDisabled, setLoginDisabled] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoginDisabled(!(email.trim() && password.trim()));
  }, [email, password]);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });
      if (error) {
        if (error.message === 'Invalid login credentials') {
          Alert.alert('Error', 'Email atau Password salah');
        } else {
          Alert.alert('Error', error.message);
        }
        setLoading(false);
        return;
      }
      const currentTime = new Date().getTime();
      await AsyncStorage.setItem('userData', JSON.stringify({
        token: data.session.access_token,
        expires: currentTime + data.session.expires_in * 1000,
      }));
      setLoading(false);
      navigation.replace('MainApp');
    } catch (error) {
      console.log(error);
      Alert.alert('Error', error.message);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fafafa' }}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <View>
            <Text style={styles.header}>Log in</Text>
            <Text style={styles.caption}>
              Selamat datang kembali di HobiTrack! 👋
            </Text>
            <View style={styles.form}>
              <View>
                <Text style={textInput.label}>Email</Text>
                <View style={textInput.box}>
                  <TextInput
                    placeholder="Masukkan email kamu"
                    placeholderTextColor={colors.grey(0.5)}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={textInput.text}
                  />
                </View>
              </View>
              <View>
                <Text style={textInput.label}>Password</Text>
                <View style={[textInput.box, textInput.row]}>
                  <TextInput
                    placeholder="Masukkan password"
                    placeholderTextColor={colors.grey(0.5)}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!passwordVisible}
                    style={[textInput.text, { flex: 1 }]}
                  />
                  <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
                    {passwordVisible
                      ? <EyeOff color={colors.grey(0.6)} size={20} />
                      : <Eye color={colors.grey(0.6)} size={20} />}
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
          <View style={{ gap: 12 }}>
            <TouchableHighlight
              style={[styles.btn, { backgroundColor: isLoginDisabled ? 'rgba(253,38,235,0.4)' : 'rgb(253,38,235)' }]}
              underlayColor={'rgba(253,38,235,0.9)'}
              onPress={handleLogin}
              disabled={isLoginDisabled}
            >
              {loading
                ? <ActivityIndicator color="#fafafa" />
                : <Text style={styles.btnText}>LOG IN</Text>}
            </TouchableHighlight>
            <View style={{ flexDirection: 'row', gap: 5, alignSelf: 'center' }}>
              <Text style={{ color: '#0a0a0a', fontSize: 13 }}>Belum punya akun?</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={{ color: 'rgb(253,38,235)', fontWeight: '600', fontSize: 13 }}>Daftar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 48,
    justifyContent: 'space-between',
  },
  header: { fontSize: 32, fontWeight: '800', color: '#ff4fea' },
  caption: { fontSize: 14, color: 'rgba(120,130,150,0.6)', marginTop: 6, marginBottom: 36 },
  form: { gap: 20 },
  btn: { borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
  btnText: { color: '#fafafa', fontSize: 14, fontWeight: '700' },
});

const textInput = StyleSheet.create({
  label: { fontSize: 13, color: 'rgb(253,38,235)', marginBottom: 6 },
  box: {
    backgroundColor: 'rgba(120,130,150,0.07)',
    height: 52,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  text: { padding: 0, color: '#0a0a0a', fontSize: 14 },
});