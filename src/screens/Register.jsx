import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableHighlight, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert, KeyboardAvoidingView,
  Platform, Keyboard, TouchableWithoutFeedback,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Eye, EyeOff } from 'lucide-react-native';
import { colors } from '../../assets/theme';
import { supabase } from '../libs/supabase';

const Register = () => {
  const navigation = useNavigation();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsDisabled(!(fullName.trim() && email.trim() && password.trim() && confirmPassword.trim()));
  }, [fullName, email, password, confirmPassword]);

  const handleRegister = async () => {
    let errorMessage = '';
    if (password !== confirmPassword) {
      errorMessage = 'Password dan konfirmasi password tidak cocok.';
    } else if (password.length < 8) {
      errorMessage = 'Panjang kata sandi harus minimal 8 karakter.';
    } else if (!/^(?=.*[A-Za-z])(?=.*\d).+$/.test(password)) {
      errorMessage = 'Password harus mengandung kombinasi huruf dan angka.';
    }
    if (errorMessage) {
      Alert.alert('Error', errorMessage);
      return;
    }
    setLoading(true);
    try {
      const { data: authData, error: signUpError } = await supabase.auth.signUp({ email, password });
      if (signUpError) throw signUpError;

      const { error: insertError } = await supabase.from('users').upsert({
        id: authData.user.id,
        full_name: fullName,
        email: email,
        photo_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
        total_hobi: 0,
        created_at: new Date().toISOString(),
      });
      if (insertError) throw insertError;

      setLoading(false);
      navigation.navigate('Login');
    } catch (error) {
      setLoading(false);
      Alert.alert('Error', error.message);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fafafa' }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            <View>
              <Text style={styles.header}>Daftar</Text>
              <Text style={styles.caption}>
                Bergabung di HobiTrack dan mulai tracking hobimu! 🚀
              </Text>
              <View style={styles.form}>
                <View>
                  <Text style={textInput.label}>Nama Lengkap</Text>
                  <View style={textInput.box}>
                    <TextInput
                      placeholder="Masukkan nama lengkap"
                      placeholderTextColor={colors.grey(0.5)}
                      value={fullName}
                      onChangeText={setFullName}
                      style={textInput.text}
                    />
                  </View>
                </View>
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
                      placeholder="Minimal 8 karakter"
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
                <View>
                  <Text style={textInput.label}>Konfirmasi Password</Text>
                  <View style={[textInput.box, textInput.row]}>
                    <TextInput
                      placeholder="Ulangi password"
                      placeholderTextColor={colors.grey(0.5)}
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                      secureTextEntry={!confirmPasswordVisible}
                      style={[textInput.text, { flex: 1 }]}
                    />
                    <TouchableOpacity onPress={() => setConfirmPasswordVisible(!confirmPasswordVisible)}>
                      {confirmPasswordVisible
                        ? <EyeOff color={colors.grey(0.6)} size={20} />
                        : <Eye color={colors.grey(0.6)} size={20} />}
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
            <View style={{ gap: 12 }}>
              <TouchableHighlight
                style={[styles.btn, { backgroundColor: isDisabled ? 'rgba(253,38,235,0.4)' : 'rgb(253,38,235)' }]}
                underlayColor={'rgba(253,38,235,0.9)'}
                onPress={handleRegister}
                disabled={isDisabled}
              >
                {loading
                  ? <ActivityIndicator color="#fafafa" />
                  : <Text style={styles.btnText}>DAFTAR</Text>}
              </TouchableHighlight>
              <View style={{ flexDirection: 'row', gap: 5, alignSelf: 'center' }}>
                <Text style={{ color: '#0a0a0a', fontSize: 13 }}>Sudah punya akun?</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                  <Text style={{ color: 'rgb(253,38,235)', fontWeight: '600', fontSize: 13 }}>Log in</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingVertical: 48, justifyContent: 'space-between' },
  header: { fontSize: 32, fontWeight: '800', color: '#f53cff' },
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