import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AccountScreen from "../Screens/AccountScreen/AccountScreen";

const Stack = createNativeStackNavigator();

const AccountScreenNavigator = () => {
    return ( 
        <Stack.Navigator>
            <Stack.Screen options={{headerShown: false, }} name="Profile" component={AccountScreen} />
        </Stack.Navigator>
     );
}
 
export default AccountScreenNavigator;