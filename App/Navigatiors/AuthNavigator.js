import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LogIn from "../Screens/AuthScreen/LogIn";
import CreateAccountScreen from "../Screens/AuthScreen/CreateAccountScreen";
import TermsAndCondition from "../Screens/AuthScreen/TermsAndCondition";

const Stack = createNativeStackNavigator()

const AuthNavigator = () => {
    return ( 
        <Stack.Navigator>
            <Stack.Screen options={{headerShown:false }} name="CreateAccount" component={CreateAccountScreen}/>
            <Stack.Screen options={{headerShown:false }} name="LogIn" component={LogIn}/>
            <Stack.Screen options={{headerShown:false }} name="TermsAndCondition" component={TermsAndCondition}/>
        </Stack.Navigator>
     );
}
 
export default AuthNavigator;