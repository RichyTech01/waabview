import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native'; 
import AuthNavigator from './App/Navigatiors/AuthNavigator';
import TabBarNavigator from './App/Navigatiors/TabBarNavigator';


const isLoggedIn = true 

export default function App() {
  return (
  <NavigationContainer>
    <StatusBar barStyle={'dark-content'} backgroundColor={'#F7F7F7'} />
        {isLoggedIn ? 
           <AuthNavigator/> :
           <TabBarNavigator/>
        }
    </NavigationContainer>
  );
}


