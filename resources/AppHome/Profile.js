import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius } from '../theme';
import {
  PrimaryButton,
  OutlineButton,
  BackButton,
  Avatar,
} from '../components';
import { useUser, initialsOf } from '../UserContext';

export default function ProfileScreen({ navigation }) {
  const { user } = useUser();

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

      <View style={s.bottom}>
        <PrimaryButton
          title="Back to Home"
          onPress={() => navigation.navigate('Home')}
        />
        <OutlineButton
          title="Logout"
          onPress={() => navigation.navigate('Landing', { screen: 'Login' })}
          style={{ marginTop: 9 }}
        />
      </View>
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
  center: { alignItems: 'center', marginTop: 4 },
  name: { fontSize: 24, fontWeight: '700', color: '#000', marginTop: 12 },
  email: { fontSize: 14, fontWeight: '300', color: colors.body, marginTop: 2 },
  card: {
    marginTop: 32,
    marginHorizontal: 29,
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
  bottom: { marginTop: 'auto', paddingHorizontal: 31, paddingBottom: 40 },
});
