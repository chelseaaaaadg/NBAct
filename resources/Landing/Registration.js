import { Button, StyleSheet, Text, View } from 'react-native';

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Registration Page</Text>
      <Button
        title="BACK TO LOGIN"
        onPress={() => {
          navigation.navigate('Landing');
        }}
      />
        <Button
        title="SUBMIT"
        onPress={() => {
          navigation.navigate('AppHome');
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