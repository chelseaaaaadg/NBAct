import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import {
  PrimaryButton,
  OutlineButton,
  Field,
  cardStyle,
} from '../components';
import { loginAPI } from '../api/Login/login';

import { useMutation } from '@tanstack/react-query';
export default function LoginScreen({ navigation, route }) {
  const [email, setEmail] = useState(route?.params?.email ?? '');
  const [password, setPassword] = useState('');

  const { mutate: loginFunction } = useMutation({
    mutationKey: ['login-api'],
    mutationFn: (data) => loginAPI(data),
    onSuccess: async (response) => {
      if (!response?.token) {
        return;
      }
      // Store the token in AsyncStorage
      AsyncStorage.setItem('token', response?.token)
      .then(() => {
        console.log('Token stored successfully');
        navigation.getParent()?.reset({
          index: 0,
          routes: [{ name: 'AppHome' }],
        });
      })
      .catch((error) => {
        console.error('Error storing token:', error);
      });
    },
    onError: (error) => {
      alert(error.response?.data?.message || error.message || 'Login failed');
    },
  });

  const handleLogin = () => {
    if (!email || !password) {
      alert('Please fill in all fields');
      return;
    }
    loginFunction({ email, password });
  };

  useEffect(() => {
  const checkToken = async () => {
    const token = await AsyncStorage.getItem("token");
    console.log("Token from AsyncStorage:", token);

    if (token) {
      navigation.getParent()?.reset({
        index: 0,
        routes: [{ name: 'AppHome' }],
      });
    }
  };
  
  checkToken();
}, []);

  return (
    <SafeAreaView style={s.screen}>
      <KeyboardAvoidingView
        style={s.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={s.top}>
          <Text style={s.logo}>
            <Text style={{ color: '#7f98ff' }}>N</Text>
            <Text style={{ color: '#2f5bff' }}>B</Text>
          </Text>
          <Text style={s.tagline}>
            Your personal workspace. Sign in and create an account.
          </Text>

          <View style={[cardStyle, s.card]}>
            <Field
              label="EMAIL ADDRESS"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              style={s.field}
              labelStyle={s.label}
              inputStyle={s.input}
            />
            <Field
              label="PASSWORD"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={[s.field, { marginTop: 7 }]}
              labelStyle={s.label}
              inputStyle={s.input}
            />
            <PrimaryButton
              title="Login"
              onPress={() => handleLogin()}
              style={s.loginBtn}
              textStyle={{ fontSize: 20 }}
            />
          </View>
        </View>

        <OutlineButton
          title="Register"
          onPress={() => navigation.navigate('Registration')}
          style={s.registerBtn}
          textStyle={{ fontSize: 20 }}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  top: { paddingHorizontal: 23, paddingTop: 59 },
  logo: {
    textAlign: 'center',
    fontSize: 85,
    lineHeight: 90,
    fontWeight: '700',
  },
  tagline: { textAlign: 'center', fontSize: 16, paddingHorizontal: 16 },
  card: {
    marginTop: 51,
    paddingTop: 39,
    paddingBottom: 25,
    paddingHorizontal: 8,
  },
  field: {},
  label: { fontSize: 15, marginLeft: 12, marginBottom: 0 },
  input: { height: 45 },
  loginBtn: { height: 52, width: 281, alignSelf: 'center', marginTop: 29 },
  registerBtn: {
    height: 52,
    width: 281,
    alignSelf: 'center',
    marginTop: 'auto',
    marginBottom: 30,
  },
});
