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

  const handleRegister = () => {
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Password dan konfirmasi password tidak cocok.');
      return;
    }
    if (password.length < 8) {
      Alert.alert('Error', 'Password minimal 8 karakter.');
      return;
    }
    if (!/^(?=.*[A-Za-z])(?=.*\d).+$/.test(password)) {
      Alert.alert('Error', 'Password harus mengandung huruf dan angka.');
      return;
    }
    setLoading(true);
    setTimeout(() => navigation.replace('Login'), 1500);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white() }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>

            <View>
              <Text style={styles.header}>Daftar</Text>
              <Text style={styles.caption}>
                Bergabung di HobiTrack dan mulai tracking hobimu! 🚀
              </Text>

              <View style={styles.form}>
                {/* Nama Lengkap */}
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

                {/* Email */}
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

                {/* Password */}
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

                {/* Konfirmasi Password */}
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

            {/* Tombol Daftar */}
            <View style={{ gap: 12 }}>
              <TouchableHighlight
                style={[styles.btn, { backgroundColor: isDisabled ? 'rgba(253,38,235,0.4)' : 'rgb(253,38,235)' }]}
                underlayColor={colors.blue(0.9)}
                onPress={handleRegister}
                disabled={isDisabled}
              >
                {loading
                  ? <ActivityIndicator color={colors.white()} />
                  : <Text style={styles.btnText}>DAFTAR</Text>}
              </TouchableHighlight>

              <View style={{ flexDirection: 'row', gap: 5, alignSelf: 'center' }}>
                <Text style={{ color: colors.black(), fontSize: 13 }}>Sudah punya akun?</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                  <Text style={{ color: colors.blue(), fontWeight: '600', fontSize: 13 }}>Log in</Text>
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
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 48,
    justifyContent: 'space-between',
  },
  header: { fontSize: 32, fontWeight: '800', color: '#f53cff' },
  caption: { fontSize: 14, color: 'rgba(120,130,150,0.6)', marginTop: 6, marginBottom: 36 },
  form: { gap: 20 },
  btn: { borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
  btnText: { color: '#fafafa', fontSize: 14, fontWeight: '700' },
});

const textInput = StyleSheet.create({
  label: { fontSize: 13, color: 'rgb(253, 38, 235)', marginBottom: 6 },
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