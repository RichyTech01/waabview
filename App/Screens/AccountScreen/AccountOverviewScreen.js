import { View,Text, Image, SafeAreaView,  } from "react-native";

import Products from "../../Component/AccountUi/AccountOverViewUi/Products";
import Orders from "../../Component/AccountUi/AccountOverViewUi/Orders";
import Stores from "../../Component/AccountUi/AccountOverViewUi/Stores";
import Header from "../../Common/Header";

const downArrow = require('../../Assets/DownArrow.png')
const PercentArrowUp = require('../../Assets/ArrowUp.png')


const AccountOverviewScreen = () => {
    return ( 
        <SafeAreaView className="flex-1 bg-white ">
            <View>
                <Header label={"Account Overview"}/>
            </View>
            <View className="mx-[20px] mt-[25px] justify-between  h-[630px]">
                <Orders />
                <Stores />
                <Products />
            </View>
            <View className="mx-[20px] mt-[28px]">
               

            </View>
        </SafeAreaView>
     );
}
 
export default AccountOverviewScreen;