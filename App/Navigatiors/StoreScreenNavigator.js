import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StoreScreen from "../Screens/StoreScreen/StoreScreen";
import NewStore from "../Screens/StoreScreen/NewStore";

const Stack = createNativeStackNavigator();

const StoreScreenNavigator = () => {
    return ( 
        <Stack.Navigator>
            <Stack.Screen options={{headerShown:false, }} name="StoreS" component={StoreScreen} />
            <Stack.Screen options={{headerShown:false, }} name="NewStore" component={NewStore} />
        </Stack.Navigator>
     );
}
 
export default StoreScreenNavigator;