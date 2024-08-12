import { createNativeStackNavigator } from "@react-navigation/native-stack";
import NotificationScreen from "../Screens/HomeScreen/NotificationScreen";
import TabBarNavigator from "./TabBarNavigator";
import CreateStoreScreen from "../Screens/StoreScreen/CreateNewStoreScreen";
import AddProductScreen from "../Screens/StoreScreen/AddProductScreen";
import StoreProductDetails from "../Screens/StoreScreen/UnPublishedStoreScreens/UnPublishedStoreProductDetails";
import EditProductDetailScreen from "../Screens/StoreScreen/EditProductDetailScreen";
import UnPublishedStoreDetailsScreen from "../Screens/StoreScreen/UnPublishedStoreScreens/UnPublishedStoreDetailsScreen";
import PublishedStoreDetailsScreen from "../Screens/StoreScreen/PublishedStoreScreens/PublishedStoreDetailsScreen";
import CreateNewProductScreen from "../Screens/StoreScreen/UnPublishedStoreScreens/CreateNewProductScreen";
import PublishedOrderDetails from "../Screens/StoreScreen/PublishedStoreScreens/PublishedOrderDetailsScreen";
import CustomerComplaint from "../Screens/HomeScreen/CustomerComplaint";
import EditAccountScreen from "../Screens/AccountScreen/EditAccountScreen";
import AccountOverviewScreen from "../Screens/AccountScreen/AccountOverviewScreen";
import AccountNotificationsScreen from "../Screens/AccountScreen/AccountNotificationsScreen";
import ConnectedChannels from "../Screens/AccountScreen/ConnectedChannels";
import ChatScreen from "../Screens/ChatsScreen/ChatScreen";
import AuthNavigator from "./AuthNavigator";

const Stack = createNativeStackNavigator();

const MainStackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="TabBarN">
      <Stack.Screen
        options={{ headerShown: false }}
        name="TabBarN"
        component={TabBarNavigator}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="NotificationS"
        component={NotificationScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="CreateStoreS"
        component={CreateStoreScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="UnPublishedStoreD"
        component={UnPublishedStoreDetailsScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="AddProductS"
        component={AddProductScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="StoreProductD"
        component={StoreProductDetails}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="EditProductD"
        component={EditProductDetailScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="PublishedStoreDetailsS"
        component={PublishedStoreDetailsScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="CreateNewProductS"
        component={CreateNewProductScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="PublishedOrderDetailsS"
        component={PublishedOrderDetails}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="CustomerC"
        component={CustomerComplaint}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="EditAccountS"
        component={EditAccountScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="AccountOverviewS"
        component={AccountOverviewScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="AccountNotificationsS"
        component={AccountNotificationsScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="ChatS"
        component={ChatScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="ConnectedC"
        component={ConnectedChannels}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name="AuthNavigator"
        component={AuthNavigator}
      />
    </Stack.Navigator>
  );
};

export default MainStackNavigator;
