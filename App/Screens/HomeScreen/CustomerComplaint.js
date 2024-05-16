import { View, Text, SafeAreaView  } from "react-native";

import Header from "../../Common/Header";

const CustomerComplaint = () => {
    return ( 
        <SafeAreaView className="flex-1 bg-white ">
            <Header label={"Customer complaint"}/>

            <View className="mx-[20px] mt-[20px]  h-[157px] justify-between">
                <View className="h-[43px] justify-between ">
                    <Text className="text-[#00000080] text-[14px] leading-[16.94px] ">Order ID</Text>
                    <Text className="text-[#000000E5] text-[16px] leading-[19.36px] ">4567</Text>
                </View>
                <View className="h-[43px] justify-between ">
                    <Text className="text-[#00000080] text-[14px] leading-[16.94px] ">Dtae</Text>
                    <Text>12th April 2024 (06:44)</Text>
                </View>
                <View className="h-[43px] justify-between ">
                    <Text className="text-[#00000080] text-[14px] leading-[16.94px] ">Total amount purchased</Text>
                    <Text className="text-[#000000E5] text-[16px] leading-[19.36px]">N560,900.00</Text>
                </View>
            </View>
            <View className="bg-[#00000026] h-[1px] mx-[20px] my-[20px] "/>

            <View className="mx-[20px]  h-[157px] justify-between">
                <View className="h-[43px] justify-between ">
                    <Text className="text-[#00000080] text-[14px] leading-[16.94px] ">Customer</Text>
                    <Text className="text-[#000000E5] text-[16px] leading-[19.36px]">Bankole Ona ara</Text>
                </View>

                <View className="h-[43px] justify-between ">
                    <Text className="text-[#00000080] text-[14px] leading-[16.94px] ">Email address</Text>
                    <Text className="text-[#000000E5] text-[16px] leading-[19.36px]">bankoleonaara72@gmail.com</Text>
                </View>

                <View className="h-[43px] justify-between ">
                    <Text className="text-[#00000080] text-[14px] leading-[16.94px] ">Phone</Text>
                    <Text className="text-[#000000E5] text-[16px] leading-[19.36px]  ">+2349164633296</Text>
                </View>
             </View>

             <View className="bg-[#00000026] h-[1px] mx-[20px] my-[20px] "/>

             <View className="mx-[20px] h-[163px] justify-between">
                <View className="h-[129px] justify-between ">
                    <Text className="text-[#00000080] text-[14px] leading-[16.94px] ">Details</Text>
                    <Text className="text-[#000000E5] text-[14px] leading-[21px]">Could you please provide me with an updated delivery timeline and any information regarding the cause of the delay? Additionally, I would like to know if there are any compensation or expedited delivery options available to rectify this situation.</Text>
                </View>
                <View className="bg-[#FF000033] justify-center items-center rounded-[20px] w-[83px] h-[20px] opacity-[80]">
                    <Text className="text-[#FF0000] text-[8px] leading-[9.68px] ">Delayed delivery</Text>
                </View>
             </View>
        </SafeAreaView>
      );
}
 
export default CustomerComplaint;