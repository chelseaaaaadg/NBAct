import { Button, StyleSheet, Text, View } from 'react-native';

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Login Page</Text>
      <Button
        title="LOGIN"
        onPress={() => {
          navigation.navigate('AppHome');
        }}
      />

           <Button
        title="REGISTER"
        onPress={() => {
          navigation.navigate('Registration');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f40cb6',
    alignItems: 'center',
    justifyContent: 'center',
  },
});