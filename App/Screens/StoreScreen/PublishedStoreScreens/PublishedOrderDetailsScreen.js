import { View, Text, SafeAreaView,Image, ScrollView  } from "react-native";


import Header from "../../../Common/Header";

const PendinggImg = require('../../../Assets/Polygon 2.png')

const PublishedOrderDetails = () => {
    return ( 
        <SafeAreaView className=" bg-white flex-1">
            <View>
                <Header label={"Order 4567"}/>
            </View>
            <ScrollView>
            <View className="mx-[20px]">
                <View className="border-b border-[#00000026]  ">
                    <View className="my-[20px]">
                    <View className="flex-row items-center my-[5]">
                        <View className="h-[62px] w-[67px] rounded-[4px] bg-[#000000B2] "></View>
                        <View className="ml-[10px] h-[39px] justify-between">
                            <Text className="text-[#000000B2] text-[14px] leading-[16.94px]  ">Halfords luxury comfy sofa</Text>
                            <Text className="font-[500] text-[14px] leading-[16.94px]  ">₦79,500.00</Text>
                        </View>
                    </View>

                    <View className="flex-row items-center my-[5px]">
                        <View className="h-[62px] w-[67px] rounded-[4px] bg-[#000000B2] "></View>
                        <View className="ml-[10px] h-[39px] justify-between">
                            <Text className="text-[#000000B2] text-[14px] leading-[16.94px]  ">Halfords luxury comfy sofa</Text>
                            <Text className="font-[500] text-[14px] leading-[16.94px]  ">₦79,500.00</Text>
                        </View>
                    </View>
                </View>
              </View>

              <View className="border-b  border-[#00000026]">
                <View className="my-[20px] h-[157px] justify-between">
                    <View>
                        <Text className="text-[#00000080] text-[14px] leading-[16.94px]">Order ID</Text>
                        <Text className="text-[#000000E5] text-[16px] leading-[19.36px] ">4567</Text>
                    </View>
                    <View>
                       <Text className="text-[#00000080] text-[14px] leading-[16.94px]">Date</Text>
                        <Text className="text-[#000000E5] text-[16px] leading-[19.36px] ">12th April 2024 (06:44)</Text>
                    </View>
                    <View>
                       <Text className="text-[#00000080] text-[14px] leading-[16.94px]" >Total amount purchased</Text>
                        <Text className="text-[#000000E5] text-[16px] leading-[19.36px] ">N560,900.00</Text>
                    </View>
                </View>
              </View>

              <View className="border-b border-[#00000026]">
                <View className="my-[20px] h-[157px] justify-between">
                    <View>
                        <Text className="text-[#00000080] text-[14px] leading-[16.94px]">Customer</Text>
                        <Text className="text-[#000000E5] text-[16px] leading-[19.36px] ">Daniel Benjamin</Text>
                    </View>
                    <View>
                       <Text className="text-[#00000080] text-[14px] leading-[16.94px]">Email address</Text>
                        <Text className="text-[#000000E5] text-[16px] leading-[19.36px] ">bankoleonaara72@gmail.com</Text>
                    </View>
                    <View>
                       <Text className="text-[#00000080] text-[14px] leading-[16.94px]" >Phone </Text>
                        <Text className="text-[#000000E5] text-[16px] leading-[19.36px] ">+2348123789056</Text>
                    </View>
                </View>
              </View>

              <View className="border-b border-[#00000026]">
                <View className="my-[20px] h-[100px] justify-between">
                    <View>
                        <Text className="text-[#00000080] text-[14px] leading-[16.94px]">City</Text>
                        <Text className="text-[#000000E5] text-[16px] leading-[19.36px] ">Lagos, Nigeria</Text>
                    </View>
                 
                    <View>
                       <Text className="text-[#00000080] text-[14px] leading-[16.94px]" >Delivery address </Text>
                        <Text className="text-[#000000E5] text-[16px] leading-[19.36px] ">311 Banana estate, Lekki, Lagos Island</Text>
                    </View>
                </View>
              </View>

              <View className="my-[20px] h-[55px] justify-between ">
                 <Text className="text-[#00000080] text-[14px] leading-[16.94px]">Status</Text>
                 <View className="bg-[#F2F2F2] w-[108px] h-[31px] justify-evenly items-center rounded-[3px]  flex-row ">
                    <Text className="text-[#000000C7] text-[14px] leading-[16.94px]  ">pending </Text>
                    <Image source={PendinggImg}/>
                 </View>
              </View>
            </View>
            </ScrollView>
        </SafeAreaView>
     );
}
 
export default PublishedOrderDetails;