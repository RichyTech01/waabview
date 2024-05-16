import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../Screens/HomeScreen/HomeScreen";

const Stack = createNativeStackNavigator()

const HomeScreenNavigator = () => {
    return ( 
        <Stack.Navigator>
            <Stack.Screen options={{headerShown:false,  }} name="HomeS" component={HomeScreen}/>
        </Stack.Navigator>
     );
}
 
export default HomeScreenNavigator;