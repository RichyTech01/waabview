import { View,Text, Image, SafeAreaView, ScrollView } from "react-native";

import Products from "../../Component/AccountUi/AccountOverViewUi/Products";
import Orders from "../../Component/AccountUi/AccountOverViewUi/Orders";
import Stores from "../../Component/AccountUi/AccountOverViewUi/Stores";
import Header from "../../Common/Header";

// const downArrow = require('../../Assets/DownArrow.png')
// const PercentArrowUp = require('../../Assets/ArrowUp.png')


const AccountOverviewScreen = () => {
    return ( 
        <SafeAreaView className="flex-1 bg-white ">
            <View>
                <Header label={"Account Overview"}/>
            </View>
            <ScrollView>
                <View className="mx-[20px] mt-[25px] justify-between  h-[630px]">
                    <Orders />
                    <Stores />
                    <Products />
                </View>

                <View className="mx-[20px] mt-[28px]">
                </View>
            </ScrollView>
        </SafeAreaView>
     );
}
 
export default AccountOverviewScreen;