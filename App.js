import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native'; 
import AuthNavigator from './App/Navigatiors/AuthNavigator';
import TabBarNavigator from './App/Navigatiors/TabBarNavigator';
import MainStackNavigator from './App/Navigatiors/MainStackNavigator';


import { createNativeStackNavigator } from '@react-navigation/native-stack';

const isLoggedIn = false 

const Stack = createNativeStackNavigator();

export default function App() {


//   const [loaded] = useFonts({
//     InterRegular: require("./App/Assets/Fonts/Inter/static/Inter-Regular.ttf"),
//  });

// if (!loaded) {
// return null;
// }


  return (
  <NavigationContainer>
    <StatusBar barStyle={'dark-content'} backgroundColor={'#F7F7F7'} />
       <MainStackNavigator />
    </NavigationContainer>
  );
}


