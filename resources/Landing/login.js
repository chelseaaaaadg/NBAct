import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import {
  PrimaryButton,
  OutlineButton,
  Field,
  cardStyle,
} from '../components';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={s.screen}>
      <KeyboardAvoidingView
        style={s.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={s.top}>
          <View style={s.logo}>
            <Text style={s.logoText}>NB</Text>
          </View>
          <Text style={s.tagline}>
            Your personal workspace. Sign in and create an account.
          </Text>

          <View style={[cardStyle, s.card]}>
            <Field
              label="EMAIL ADDRESS"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              style={{ height: 94 }}
            />
            <Field
              label="PASSWORD"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={{ marginTop: 14 }}
            />
          </View>
        </View>

        <View style={s.bottom}>
          <PrimaryButton
            title="Login"
            onPress={() => navigation.navigate('AppHome', { screen: 'Home' })}
          />
          <OutlineButton
            title="Register"
            onPress={() => navigation.navigate('Registration')}
            style={{ marginTop: 9 }}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  top: { paddingHorizontal: 23, paddingTop: 20 },
  logo: {
    alignSelf: 'center',
    width: 148,
    height: 86,
    borderRadius: 53,
    backgroundColor: colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: { color: colors.bg, fontSize: 40, fontWeight: '700' },
  tagline: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 16,
    marginBottom: 38,
    paddingHorizontal: 16,
  },
  card: { paddingVertical: 24, paddingHorizontal: 24, minHeight: 240 },
  bottom: { marginTop: 'auto', paddingHorizontal: 31, paddingBottom: 100 },
});
