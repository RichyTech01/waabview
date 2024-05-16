import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LogIn from "../Screens/AuthScreen/LogIn";
import CreateAccountScreen from "../Screens/AuthScreen/CreateAccountScreen";
import OnboardingScreen from "../Screens/OnboardingScreen/OnboardingScreen";
import TermsAndCondition from "../Screens/AuthScreen/TermsAndCondition";
import TabBarNavigator from "./TabBarNavigator";
import MainStackNavigator from "./MainStackNavigator";

const Stack = createNativeStackNavigator()

const AuthNavigator = () => {
    return ( 
        <Stack.Navigator initialRouteName="OnboardingS">
            <Stack.Screen options={{headerShown:false }} name="OnboardingS" component={OnboardingScreen}/>
            <Stack.Screen options={{headerShown:false }} name="CreateAccount" component={CreateAccountScreen}/>
            <Stack.Screen options={{headerShown:false }} name="LogIn" component={LogIn}/>
            <Stack.Screen options={{headerShown:false }} name="TermsAndCondition" component={TermsAndCondition}/>
            <Stack.Screen options={{headerShown:false }} name="TabBarNavigator" component={TabBarNavigator}/>
            <Stack.Screen options={{headerShown:false }} name="MainStackNav" component={MainStackNavigator}/>
        </Stack.Navigator>
     );
}
 
export default AuthNavigator;