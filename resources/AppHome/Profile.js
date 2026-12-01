import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius } from '../theme';
import { BackButton, Avatar } from '../components';
import { useUser, initialsOf } from '../UserContext';
import { useMutation } from '@tanstack/react-query';
import { logoutAPI } from '../api/Login/login';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen({ navigation }) {
  const { user } = useUser();

const { mutate: logoutFunction } = useMutation({
    mutationKey: ['logout-api'],
    mutationFn: () => logoutAPI(),

    onSuccess: async (response) => {
      AsyncStorage.removeItem('token')
      .then(() => {
        console.log('Token removed successfully');
        navigation.getParent()?.reset({
          index: 0,
          routes: [{ name: 'Landing' }],
        });
      })
      .catch((error) => {
        console.error('Error removing token:', error);
      });
    },
    onError: (error) => {
      alert(error.response?.data?.message || error.message || 'Login failed');
      AsyncStorage.removeItem('token')
      .then(() => {
        console.log('Token removed successfully');
        navigation.getParent()?.reset({
          index: 0,
          routes: [{ name: 'Landing' }],
        });
      })
      .catch((error) => {
        console.error('Error removing token:', error);
      });
    },
  });

  const handleLogout = async () => {
    logoutFunction();
  };

  return (
    <SafeAreaView style={s.screen}>
      <View style={s.header}>
        <View style={s.backWrap}>
          <BackButton onPress={() => navigation.goBack()} />
        </View>
        <Text style={s.title}>Profile</Text>
      </View>

      <View style={s.center}>
        <Avatar initials={initialsOf(user.name)} size={116} ring />
        <Text style={s.name}>{user.name}</Text>
        <Text style={s.email}>{user.email}</Text>
      </View>

      <View style={s.card}>
        <Text style={s.cardTitle}>your profile details will appear here</Text>
        <Text style={s.cardBody}>
          Personal preferences, bio, and connected settings will populate in this section.
        </Text>
      </View>

      <Pressable
        onPress={() => handleLogout()}
        style={({ pressed }) => [s.logout, pressed && { opacity: 0.85 }]}
      >
        <Text style={s.logoutText}>Logout</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  header: { height: 56, justifyContent: 'center', paddingHorizontal: 23 },
  backWrap: { position: 'absolute', left: 23, zIndex: 1 },
  title: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  center: { alignItems: 'center', marginTop: 57 },
  name: { fontSize: 24, fontWeight: '700', color: '#000', marginTop: 6 },
  email: { fontSize: 14, fontWeight: '300', color: colors.body, marginTop: 2 },
  card: {
    marginTop: 33,
    marginHorizontal: 23,
    height: 218,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.blue,
    backgroundColor: colors.cardFill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
    textAlign: 'center',
  },
  cardBody: {
    fontSize: 11,
    color: colors.body,
    textAlign: 'center',
    marginTop: 10,
  },
  logout: {
    marginTop: 'auto',
    marginBottom: 34,
    alignSelf: 'center',
    width: 198,
    height: 47,
    borderRadius: radius.card,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: { color: '#f5f5f5', fontSize: 22, fontWeight: '700' },
});
