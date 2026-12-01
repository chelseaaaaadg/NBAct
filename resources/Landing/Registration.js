import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import {
  PrimaryButton,
  BackButton,
  Field,
} from '../components';
import { useUser } from '../UserContext';
import { useMutation } from '@tanstack/react-query';
import { registerAPI } from '../api/Login/login';

export default function RegistrationScreen({ navigation }) {
  const { setUser } = useUser();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

const { mutate: RegisterFunction } = useMutation({
    mutationKey: ['register-api'],
    mutationFn: (data) => registerAPI(data),
    
    onSuccess: () => {
      Alert.alert('Account created', 'Please log in with your new account.', [
        {
          text: 'OK',
          onPress: () => navigation.reset({
            index: 0,
            routes: [{ name: 'Login', params: { email: email.trim() } }],
          }),
        },
      ]);
    },
    onError: (error) => {
      alert(error.response?.data?.message || error.message || 'Registration failed');
    },
  });

  const submit = () => {
    if (!name.trim() || !email.trim() || !password) {
      Alert.alert('Missing details', 'Please fill in all fields.');
      return;
    }
    setUser({ name: name.trim(), email: email.trim() });
    RegisterFunction({ name: name.trim(), email: email.trim(), password });
  };

  return (
    <SafeAreaView style={s.screen}>
      <ScrollView
        contentContainerStyle={s.content}
        keyboardShouldPersistTaps="handled"
      >
        <BackButton onPress={() => navigation.goBack()} />
        <Text style={s.title}>Create Account</Text>
        <Text style={s.subtitle}>
          Fill in your details below to register and access your home dashboard
        </Text>

        <Field
          label="FULL NAME"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          style={s.field}
        />
        <Field
          label="EMAIL ADDRESS"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          style={s.field}
        />
        <Field
          label="PASSWORD"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={s.field}
        />

        <PrimaryButton
          title="Submit"
          onPress={submit}
          style={s.submit}
          textStyle={{ fontSize: 22 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  content: { paddingHorizontal: 23, paddingTop: 12, paddingBottom: 40 },
  title: { fontSize: 30, fontWeight: '700', marginTop: 26, marginLeft: 7 },
  subtitle: {
    fontSize: 14,
    fontWeight: '300',
    color: colors.subtitle,
    marginLeft: 7,
    marginTop: 2,
    marginBottom: 24,
  },
  field: { marginBottom: 14 },
  submit: {
    height: 54,
    width: 285,
    alignSelf: 'center',
    marginTop: 11,
  },
});
