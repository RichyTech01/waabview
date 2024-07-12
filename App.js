import { StatusBar } from 'react-native';
import { useEffect, useState , useContext} from 'react';
import { NavigationContainer } from '@react-navigation/native'; 
import MainStackNavigator from './App/Navigatiors/MainStackNavigator';
import AuthNavigator from './App/Navigatiors/AuthNavigator';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { getItem } from './App/Utils/Storage';


SplashScreen.preventAutoHideAsync()

export default App = () => {

    const [isAuthenticated, setIsAuthenticated] = useState(false)


    const [fontLoaded] = useFonts({
      'Inter-Medium': require("./App/Assets/Fonts/Inter/static/Inter-Medium.ttf"),
      'Inter-Regular': require("./App/Assets/Fonts/Inter/static/Inter-Regular.ttf"),
      'Inter-SemiBold': require("./App/Assets/Fonts/Inter/static/Inter-SemiBold.ttf"),
    });

  
    useEffect(() => {
      if (fontLoaded) {
        SplashScreen.hideAsync();
      }
    }, [fontLoaded]);


    useEffect(() => {
      const checkAuthStatus = async () => {
        const accessToken = await getItem('accessToken');
        if (accessToken) {
          setIsAuthenticated(true);
        }
      };
  
      checkAuthStatus();
    }, []);

  return (
    <NavigationContainer >
       <StatusBar barStyle={'default'} backgroundColor={'white'} />
       {isAuthenticated ? <MainStackNavigator /> : <AuthNavigator />}
       </NavigationContainer>
  );
}


