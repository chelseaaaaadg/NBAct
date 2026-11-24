import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './login';
import HomeScreen from '../AppHome/home';


const Stack = createStackNavigator();

export default function LandingNavigator () {
  return (
      <Stack.Navigator screenOptions={{ headerShown: false}} >
         <Stack.Screen name="Login" component={LoginScreen}/>
      </Stack.Navigator>
      
  );
}