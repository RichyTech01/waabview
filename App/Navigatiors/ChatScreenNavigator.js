import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ChatListScreen from "../Screens/ChatsScreen/ChatListScreen";
import ChatScreen from "../Screens/ChatsScreen/ChatScreen";

const Stack = createNativeStackNavigator();

const ChatScreenNavigator = () => {

    return ( 
        <Stack.Navigator initialRouteName="ChatListScreen">
            <Stack.Screen options={{headerShown:false}} name="ChatListScreen" component={ChatListScreen}/>
        </Stack.Navigator>
     );
}
 
export default ChatScreenNavigator;