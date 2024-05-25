import { Platform } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View } from "react-native";


import HomeScreenNavigator from "./HomeScreenNavigator";
import OrderScreenNavigator from "./OrderScreenNavigator";
import StoreScreenNavigator from "./StoreScreenNavigator";
import AccountScreenNavigator from "./AccountScreenNavigator"; 
import ChatScreenNavigator from "./ChatScreenNavigator";


import Home from "../Assets/Svg/Home.svg"
import Store from  "../Assets/Svg/Store.svg"
import Order from "../Assets/Svg/Order.svg"
import Chat from "../Assets/Svg/Chat.svg"
import Profile from "../Assets/Svg/Account.svg"


const Tab = createBottomTabNavigator()

const TabBarNavigator = () => {

    return ( 
        <Tab.Navigator screenOptions={{
            tabBarActiveTintColor:'#3BB855',
            tabBarStyle:{
                height:79,
                backgroundColor:'#FFFFFF',
                borderTopColor:'#0000000D',
                justifyContent:'center',
                alignItems:'center',
            },
            tabBarLabelStyle:{
                fontSize:12,
                fontFamily:'Inter-Regular',
            },
        
            tabBarItemStyle:{
                marginBottom: Platform.OS === 'ios' ? null:15,
                marginTop: Platform.OS === 'ios' ? null:15,
            }
            
        }}>
            <Tab.Screen options={{headerShown:false, tabBarIcon:({focused}) =>  focused? (<Home stroke="#3BB855"/>) : (<Home stroke="#808080"/>)}} name="Home" component={HomeScreenNavigator}/>
            <Tab.Screen options={{headerShown:false,tabBarIcon:({focused}) =>  focused? (<Store stroke="#3BB855"/>) : (<Store stroke="#808080"/>)}} name="Store" component={StoreScreenNavigator}/>
            <Tab.Screen options={{headerShown:false, tabBarIcon:({focused}) => focused? (<Order stroke="#3BB855"/>) : (<Order stroke="#808080"/>)}}  name="Order" component={OrderScreenNavigator}/>
            <Tab.Screen options={{headerShown:false, tabBarIcon:({focused}) => focused? (<Chat stroke="#3BB855"/>) : (<Chat stroke="#808080"/>)}}  name="Chats" component={ChatScreenNavigator}/>
            <Tab.Screen options={{headerShown:false, tabBarIcon:({focused}) => focused? (<Profile stroke="#3BB855"/>) : (<Profile stroke="#808080"/>)}} name="Account" component={AccountScreenNavigator}/>
        </Tab.Navigator>
     );
}
 
export default TabBarNavigator;

