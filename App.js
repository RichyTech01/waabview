import { StatusBar } from 'react-native';
import { useEffect, useState , useContext} from 'react';
import { NavigationContainer } from '@react-navigation/native'; 
import MainStackNavigator from './App/Navigatiors/MainStackNavigator';
import AuthNavigator from './App/Navigatiors/AuthNavigator';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import AsyncStorage from "@react-native-async-storage/async-storage";



SplashScreen.preventAutoHideAsync()

export default App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);


    const [fontLoaded] = useFonts({
      'Inter-Medium': require("./App/Assets/Fonts/Inter/static/Inter-Medium.ttf"),
      'Inter-Regular': require("./App/Assets/Fonts/Inter/static/Inter-Regular.ttf"),
      'Inter-SemiBold': require("./App/Assets/Fonts/Inter/static/Inter-SemiBold.ttf"),
    });

    useEffect(() => {
      const checkAuthStatus = async () => {
        try {
          const storedToken = await AsyncStorage.getItem('authToken');
          setIsAuthenticated(!!storedToken);
        } catch (error) {
          console.error('Error checking auth status', error);
          setIsAuthenticated(false);
        }
      };
  
      checkAuthStatus();
    }, []);
  
    useEffect(() => {
      if (fontLoaded) {
        SplashScreen.hideAsync();
      }
    }, [fontLoaded]);
  
    if (!fontLoaded || isAuthenticated === null) {
      return null;
    }


  return (
  <NavigationContainer >
    <StatusBar barStyle={'default'} backgroundColor={'white'} />
    {isAuthenticated ? (
      <MainStackNavigator/>
    ): (
     <AuthNavigator/>
    )}
    </NavigationContainer>
  );
}


