import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './home';
import LoginScreen from '../Landing/login';

const Stack = createStackNavigator();

export default function AppHomeNavigator () {
  return (
      <Stack.Navigator screenOptions={{ headerShown: false}} >
         <Stack.Screen name="Home" component={HomeScreen}/>
      </Stack.Navigator>
      
  );
}