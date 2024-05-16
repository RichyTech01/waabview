import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OrderScreen from "../Screens/OrderScreen/OrderScreen";

const Stack = createNativeStackNavigator();

const OrderScreenNavigator = () => {
    return ( 
        <Stack.Navigator>
            <Stack.Screen options={{headerShown:false }} name="OrderS" component={OrderScreen} />
        </Stack.Navigator>
     );
}
 
export default OrderScreenNavigator;

