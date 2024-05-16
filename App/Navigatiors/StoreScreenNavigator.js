import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StoreScreen from "../Screens/StoreScreen/StoreScreen";

const Stack = createNativeStackNavigator();

const StoreScreenNavigator = () => {
    return ( 
        <Stack.Navigator>
            <Stack.Screen options={{headerShown:false, }} name="StoreS" component={StoreScreen} />
        </Stack.Navigator>
     );
}
 
export default StoreScreenNavigator;