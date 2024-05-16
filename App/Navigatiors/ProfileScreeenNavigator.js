import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProfileScreen from "../Screens/ProfileScreen/ProfileScreen";

const Stack = createNativeStackNavigator();

const ProfileScreeenNavigator = () => {
    return ( 
        <Stack.Navigator>
            <Stack.Screen options={{headerShown: false, }} name="Profile" component={ProfileScreen} />
        </Stack.Navigator>
     );
}
 
export default ProfileScreeenNavigator;