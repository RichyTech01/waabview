import { Image } from "react-native";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreenNavigator from "./HomeScreenNavigator";
import OrderScreenNavigator from "./OrderScreenNavigator";
import StoreScreenNavigator from "./StoreScreenNavigator";
import ProfileScreeenNavigator from "./ProfileScreeenNavigator";
 

const HomeIcon = require('../Assets/butomTabIcon/homeTabIcon.png')
const ActiveHomeIcon = require('../Assets/butomTabIcon/homeTabIconActive.png')
const StoreIcon = require('../Assets/butomTabIcon/StoreTabIconActive.png')

const Tab = createBottomTabNavigator()

const TabBarNavigator = () => {

    return ( 
        <Tab.Navigator screenOptions={{
            tabBarActiveTintColor:'green',
            tabBarStyle:{
                height: 79,
                backgroundColor:'#FFFFFF',
                borderTopColor:'#0000000D'
            },
            tabBarLabelStyle:{
                fontSize:12
            }
             
        }}>
            <Tab.Screen options={{headerShown:false, tabBarIcon:({focused}) => <Image source={!focused ? HomeIcon: ActiveHomeIcon}/>}}  name="Home" component={HomeScreenNavigator}/>
            <Tab.Screen options={{headerShown:false, }}  name="Store" component={StoreScreenNavigator}/>
            <Tab.Screen options={{headerShown:false, }}  name="Order" component={OrderScreenNavigator}/>
            <Tab.Screen options={{headerShown:false, }}  name="profile" component={ProfileScreeenNavigator}/>
        </Tab.Navigator>
     );
}
 
export default TabBarNavigator;

