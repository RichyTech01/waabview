import { StatusBar } from 'react-native';
import { useEffect, useState , useContext} from 'react';
import { NavigationContainer } from '@react-navigation/native'; 
import MainStackNavigator from './App/Navigatiors/MainStackNavigator';
import AuthNavigator from './App/Navigatiors/AuthNavigator';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { getItem } from './App/Utils/Storage';
import { StoreProvider } from './App/Context/IdContext';

SplashScreen.preventAutoHideAsync()

export default App = () => {

    const [isAuthenticated, setIsAuthenticated] = useState(false)


    const [fontLoaded] = useFonts({
      'Inter-Medium': require("./App/Assets/Fonts/Inter/static/Inter-Medium.ttf"),
      'Inter-Regular': require("./App/Assets/Fonts/Inter/static/Inter-Regular.ttf"),
      'Inter-SemiBold': require("./App/Assets/Fonts/Inter/static/Inter-SemiBold.ttf"),
    });

  
    useEffect(() => {
      if (fontLoaded || !checkAuthStatus) {
        SplashScreen.hideAsync();
      }
    }, [fontLoaded]);

    const checkAuthStatus = async () => {
      const accessToken = await getItem('accessToken');
      if (accessToken) {
        setIsAuthenticated(true);
      } else{
        setIsAuthenticated(false)
      }
    };

    useEffect(() => {
      checkAuthStatus();
    }, []);

  return (
    <StoreProvider>
      <NavigationContainer >
          <StatusBar barStyle={'default'} backgroundColor={'white'} />
         {isAuthenticated ? <MainStackNavigator /> : <AuthNavigator />}
       </NavigationContainer>
    </StoreProvider>
  );
}


