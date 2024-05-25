import { View, SafeAreaView  } from "react-native";

import Header from "../../Common/Header";
import SmallText from "../../Common/SmallText";

const CustomerComplaint = () => {
    return ( 
        <SafeAreaView className="flex-1 bg-white ">
            <Header label={"Customer complaint"}/>

            <View className="mx-[20px] mt-[20px]  h-[157px] justify-between">
                <View className="h-[43px] justify-between ">
                    <SmallText className="text-[#00000080] text-[14px] leading-[16.94px] ">Order ID</SmallText>
                    <SmallText className="text-[#000000E5] text-[16px] leading-[19.36px] ">4567</SmallText>
                </View>
                <View className="h-[43px] justify-between ">
                    <SmallText className="text-[#00000080] text-[14px] leading-[16.94px] ">Date</SmallText>
                    <SmallText>12th April 2024 (06:44)</SmallText>
                </View>
                <View className="h-[43px] justify-between ">
                    <SmallText className="text-[#00000080] text-[14px] leading-[16.94px] ">Total amount purchased</SmallText>
                    <SmallText className="text-[#000000E5] text-[16px] leading-[19.36px]">N560,900.00</SmallText>
                </View>
            </View>
            <View className="bg-[#00000026] h-[1px] mx-[20px] my-[20px] "/>

            <View className="mx-[20px]  h-[157px] justify-between">
                <View className="h-[43px] justify-between ">
                    <SmallText className="text-[#00000080] text-[14px] leading-[16.94px] ">Customer</SmallText>
                    <SmallText className="text-[#000000E5] text-[16px] leading-[19.36px]">Bankole Ona ara</SmallText>
                </View>

                <View className="h-[43px] justify-between ">
                    <SmallText className="text-[#00000080] text-[14px] leading-[16.94px] ">Email address</SmallText>
                    <SmallText className="text-[#000000E5] text-[16px] leading-[19.36px]">bankoleonaara72@gmail.com</SmallText>
                </View>

                <View className="h-[43px] justify-between ">
                    <SmallText className="text-[#00000080] text-[14px] leading-[16.94px] ">Phone</SmallText>
                    <SmallText className="text-[#000000E5] text-[16px] leading-[19.36px]  ">+2349164633296</SmallText>
                </View>
             </View>

             <View className="bg-[#00000026] h-[1px] mx-[20px] my-[20px] "/>

             <View className="mx-[20px] h-[163px] justify-between">
                <View className="h-[129px] justify-between ">
                    <SmallText className="text-[#00000080] text-[14px] leading-[16.94px] ">Details</SmallText>
                    <SmallText className="text-[#000000E5] text-[14px] leading-[21px]">Could you please provide me with an updated delivery timeline and any information regarding the cause of the delay? Additionally, I would like to know if there are any compensation or expedited delivery options available to rectify this situation.</SmallText>
                </View>
                <View className="bg-[#FF000033] justify-center items-center rounded-[20px] w-[83px] h-[20px] opacity-[80]">
                    <SmallText className="text-[#FF0000] text-[8px] leading-[9.68px] ">Delayed delivery</SmallText>
                </View>
             </View>
        </SafeAreaView>
      );
}
 
export default CustomerComplaint;