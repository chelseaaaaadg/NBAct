import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import {
  PrimaryButton,
  OutlineButton,
  BackButton,
  Field,
} from '../components';
import { useUser } from '../UserContext';

export default function RegistrationScreen({ navigation }) {
  const { setUser } = useUser();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = () => {
    if (!name.trim() || !email.trim() || !password) {
      Alert.alert('Missing details', 'Please fill in all fields.');
      return;
    }
    setUser({ name: name.trim(), email: email.trim() });
    navigation.navigate('AppHome', { screen: 'Home' });
  };

  return (
    <SafeAreaView style={s.screen}>
      <ScrollView
        contentContainerStyle={s.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={s.top}>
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
        </View>

        <View style={s.bottom}>
          <PrimaryButton title="Submit" onPress={submit} />
          <OutlineButton
            title="Back to Login"
            onPress={() => navigation.goBack()}
            style={{ marginTop: 9 }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  content: { flexGrow: 1 },
  top: { paddingHorizontal: 23, paddingTop: 12 },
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
  bottom: {
    marginTop: 'auto',
    paddingHorizontal: 31,
    paddingTop: 40,
    paddingBottom: 100,
  },
});
