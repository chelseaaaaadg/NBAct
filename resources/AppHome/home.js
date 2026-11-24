import { Button, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Home Page</Text>
      <Button
        title="BACK TO LOGIN"
        onPress={() => navigation.navigate('Landing')}
      />

        <Button
        title="VIEW PROFILE"
        onPress={() => navigation.navigate('Profile')}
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