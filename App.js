import React, { useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './resources/AppNavigator';
import { UserContext } from './resources/UserContext';

export default function App() {
  const [user, setUser] = useState({
    name: 'Chelsea De Guzman',
    email: 'chelseadeguzman@gmail.com',
  });
  const userContext = useMemo(() => ({ user, setUser }), [user]);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <UserContext.Provider value={userContext}>
          <StatusBar style="dark" />
          <AppNavigator />
        </UserContext.Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
