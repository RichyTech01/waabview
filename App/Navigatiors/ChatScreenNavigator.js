import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ChatScreen from "../Screens/ChatsScreen/ChatListScreen";

const Stack = createNativeStackNavigator();

const ChatScreenNavigator = () => {

    return ( 
        <Stack.Navigator>
            <Stack.Screen options={{headerShown:false}} name="ChatS" component={ChatScreen}/>
        </Stack.Navigator>
     );
}
 
export default ChatScreenNavigator;