import { Image, Platform } from "react-native";


import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreenNavigator from "./HomeScreenNavigator";
import OrderScreenNavigator from "./OrderScreenNavigator";
import StoreScreenNavigator from "./StoreScreenNavigator";
import ProfileScreeenNavigator from "./ProfileScreeenNavigator";
 

const HomeIcon = require('../Assets/butomTabIcon/homeTabIcon.png')
const ActiveHomeIcon = require('../Assets/butomTabIcon/homeTabIconActive.png')
const StoreIcon = require('../Assets/shop.png')
const StoreIconActive = require('../Assets/butomTabIcon/StoreTabIconActive.png')
const OrderIcon = require('../Assets/butomTabIcon/OrdersTabIcon.png')
const ProfileIcon = require('../Assets/butomTabIcon/ProfileTabIcon.png')


const Tab = createBottomTabNavigator()

const TabBarNavigator = () => {

    return ( 
        <Tab.Navigator screenOptions={{
            tabBarActiveTintColor:'green',
            tabBarStyle:{
                height: 79,
                backgroundColor:'#FFFFFF',
                borderTopColor:'#0000000D',
            },
            tabBarLabelStyle:{
                fontSize:12,
                marginBottom: Platform.OS === 'android'? 21:null
            },
            tabBarIconStyle:{
                marginTop: Platform.OS === 'android'? 10:2,
            }
             
        }}>
            <Tab.Screen options={{headerShown:false, tabBarIcon:({focused}) => <Image source={!focused ? HomeIcon: ActiveHomeIcon}/>}}  name="Home" component={HomeScreenNavigator}/>
            <Tab.Screen options={{headerShown:false,tabBarIcon:({focused}) => <Image source={!focused ? StoreIcon: StoreIconActive}/> }}  name="Store" component={StoreScreenNavigator}/>
            <Tab.Screen options={{headerShown:false, tabBarIcon:({focused}) => <Image source={!focused ? OrderIcon: StoreIconActive}/> }}  name="Order" component={OrderScreenNavigator}/>
            <Tab.Screen options={{headerShown:false, tabBarIcon:({focused}) => <Image source={!focused ? ProfileIcon: StoreIconActive}/> }}  name="Account" component={ProfileScreeenNavigator}/>
        </Tab.Navigator>
     );
}
 
export default TabBarNavigator;

