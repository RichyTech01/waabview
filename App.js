import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native'; 
import MainStackNavigator from './App/Navigatiors/MainStackNavigator';
import AuthNavigator from './App/Navigatiors/AuthNavigator';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';


SplashScreen.preventAutoHideAsync()

export default function App() {


    const [fontLoaded] = useFonts({
      'Inter-Medium': require("./App/Assets/Fonts/Inter/static/Inter-Medium.ttf"),
      'Inter-Regular': require("./App/Assets/Fonts/Inter/static/Inter-Regular.ttf"),
      'Inter-SemiBold': require("./App/Assets/Fonts/Inter/static/Inter-SemiBold.ttf"),
    });


  if (!fontLoaded) {
    return undefined;
  }

  let isloggedIn = false

  return (
  <NavigationContainer >
    <StatusBar barStyle={'dark-content'} backgroundColor={'white'} />
    {isloggedIn ? (
      <MainStackNavigator/>
    ): (
     <AuthNavigator/>
    )}
    </NavigationContainer>
  );
}


