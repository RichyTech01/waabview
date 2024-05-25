import { View, SafeAreaView  } from "react-native";

import SmallText from "../../Common/SmallText";
import Header from "../../Common/Header";
import ToggleSwitch from "../../Common/Switch";


const AccountNotificationsScreen = () => {
     
    return ( 
        <SafeAreaView className="flex-1 bg-white ">
            <View>
                <Header label={"Notifications"}/>
            </View>

            <View className="mx-[20px] mt-[10px] ">
                <SmallText className="text-[12px] text-[#000000CC] leading-[18px] ">Receive notifications on your device about activities on your storefront</SmallText>

                <View className="h-[171px] rounded-[11px] border border-[#EFEFEF] mt-[20px] justify-between">
                    <View className="mx-[19px] flex-row justify-between h-[57px] items-center border-b border-b-[#EFEFEF]  ">
                        <SmallText className="leading-[21px] text-[14px]">New orders </SmallText>
                        <ToggleSwitch  />
                    </View>
                    <View className="mx-[19px] flex-row justify-between h-[57px] items-center border-b border-b-[#EFEFEF]  ">
                        <SmallText className="leading-[21px] text-[14px]">Customer complaints </SmallText>
                        <ToggleSwitch  />
                    </View>
                    <View className="mx-[19px] flex-row justify-between h-[57px] items-center border-b border-b-[#EFEFEF]  ">
                        <SmallText className="leading-[21px] text-[14px]">Connected bots</SmallText>
                        <ToggleSwitch  />
                    </View>
                </View>
            </View>
        </SafeAreaView>
     );
}
 
export default AccountNotificationsScreen;