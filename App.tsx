import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { StarWarsNavigator } from './src/navigator/StarWarsNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <StarWarsNavigator />
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
