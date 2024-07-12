import { View, SafeAreaView, StatusBar, ScrollView } from "react-native";

import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import AccountOptionsUi from "../../Component/AccountUi/AccountOptionsUi";




const AccountScreen = (navigation) => {

   
    return ( 
        <SafeAreaView className="x bg-white flex-1">
            <ScrollView>
                <View className="pb-[20]">
            <StatusBar backgroundColor={"white"}/>
            <View className="mt-[30px] #EFEFEF">
                <View className="rounded-full bg-green-300 h-[80px] w-[80px] mx-auto "></View>
                <View className="mx-auto mt-[15px] items-center ">
                    <CustomText  className="font-[500] text-[16px] leading-[19.36px]  ">Bankole Ona ara </CustomText>
                    <SmallText  className="text-[#00000080] text-[12px] leading-[14.52px] ">Joined 12th May, 2024</SmallText>
                </View>

                <View className="flex-row justify-around mx-[17px] mt-[30px]">
                    <View className="items-center justify-between h-[37px]">
                        <CustomText className="text-[16px] font-[500] leading-[19.36px] ">11</CustomText>
                        <SmallText className="text-[12px] text-[#000000B2] leading-[14.52px] ">Stores</SmallText>
                    </View>
                    <View className="items-center justify-between h-[37px]">
                        <CustomText className="text-[16px] font-[500] leading-[19.36px] ">1,479</CustomText>
                        <SmallText className="text-[12px] text-[#000000B2] leading-[14.52px] ">Orders</SmallText>
                    </View>
                    <View className="items-center justify-between h-[37px]">
                        <CustomText className="text-[16px] font-[500] leading-[19.36px] ">52</CustomText>
                        <SmallText className="text-[12px] text-[#000000B2] leading-[14.52px] ">Products</SmallText>
                    </View>
                </View>

                <View className="mx-[20px]">
                    <AccountOptionsUi />
                </View>
            </View>
            </View>
            </ScrollView>
        </SafeAreaView>
     );
}
 
export default AccountScreen;