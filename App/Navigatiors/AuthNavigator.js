import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LogIn from "../Screens/AuthScreen/LogIn";
import CreateAccountScreen from "../Screens/AuthScreen/CreateAccountScreen";
import OnboardingScreen from "../Screens/OnboardingScreen/OnboardingScreen";
import TermsAndCondition from "../Screens/AuthScreen/TermsAndCondition";
import MainStackNavigator from "./MainStackNavigator";
import UseSession from "../Utils/AuthHelper/useSession";

const Stack = createNativeStackNavigator()


const AuthNavigator = () => {
    return ( 
        <Stack.Navigator >
            <Stack.Screen options={{headerShown:false }} name="OnboardingS" component={OnboardingScreen}/>
            <Stack.Screen options={{headerShown:false }} name="CreateAccount" component={CreateAccountScreen}/>
            <Stack.Screen options={{headerShown:false }} name="LogIn" component={LogIn}/>
            <Stack.Screen options={{headerShown:false }} name="TermsAndCondition" component={TermsAndCondition}/>
            <Stack.Screen options={{headerShown:false }} name="MainStackNav" component={MainStackNavigator}/>
            <Stack.Screen options={{headerShown:false }} name="UseSession" component={UseSession}/>
        </Stack.Navigator>
     );
}

 
export default AuthNavigator;