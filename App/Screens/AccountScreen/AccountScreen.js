import { View, Text, SafeAreaView } from "react-native";

import AccountOptionsUi from "../../Component/AccountUi/AccountOptionsUi";

const ProfileScreen = () => {
    return ( 
        <SafeAreaView className="x bg-white flex-1">
            <View className="mt-[30px] #EFEFEF">
                <View className="rounded-full bg-green-300 h-[80px] w-[80px] mx-auto "></View>
                <View className="mx-auto mt-[15px] items-center ">
                    <Text  className="font-[500] text-[16px] leading-[19.36px]  ">Temilade Abayomi</Text>
                    <Text  className="text-[#00000080] text-[12px] leading-[14.52px] ">Joined 12th May, 2024</Text>
                </View>

                <View className="flex-row justify-around mx-[17px] mt-[30px]">
                    <View className="items-center justify-between h-[37px]">
                        <Text className="text-[16px] font-[500] leading-[19.36px] ">11</Text>
                        <Text className="text-[12px] text-[#000000B2] leading-[14.52px] ">Stores</Text>
                    </View>
                    <View className="items-center justify-between h-[37px]">
                        <Text className="text-[16px] font-[500] leading-[19.36px] ">1,479</Text>
                        <Text className="text-[12px] text-[#000000B2] leading-[14.52px] ">Orders</Text>
                    </View>
                    <View className="items-center justify-between h-[37px]">
                        <Text className="text-[16px] font-[500] leading-[19.36px] ">52</Text>
                        <Text className="text-[12px] text-[#000000B2] leading-[14.52px] ">Products</Text>
                    </View>
                </View>

                <View className="mx-[20px]">
                    <AccountOptionsUi />
                </View>
            </View>
        </SafeAreaView>
     );
}
 
export default ProfileScreen;