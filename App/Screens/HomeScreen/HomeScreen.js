import { View, Text, SafeAreaView, Image, Platform, ScrollView } from "react-native";


const Logo = require('../../Assets/waabotLogo.png')
const NotificationLogo = require('../../Assets/NotificationImg.png')
const OrderPics = require('../../Assets/Group 2078.png')

const HomeScreen = () => {
    return ( 
        <SafeAreaView className="bg-[#F7F7F7] flex-1">
            <View className={`${Platform.OS === 'android' ? 'mt-[10px]':'undefined'}`}>
                <View className="flex-row mx-[20px] justify-between items-center py-3">
                   <Image source={Logo}/>
                    <View className="bg-white h-[40px] w-[40px] rounded-full justify-center items-center ">
                        <Image source={NotificationLogo} />
                        <View  className="bg-[#FF0000] h-[14px] w-[13px] rounded-full justify-center items-center absolute right-0 mr-[7] mt-[5px] top-0 ">
                           <Text className="text-white text-[8px]">10</Text>
                        </View >
                    </View>
                </View>

                <ScrollView className="">
                    <View className="bg-white h-[186px] rounded-[10px] mx-[19px] mt-[2px] border border-[#EFEFEF] p-3">
                        <View className="flex-row justify-between ">
                             <Text className="text-[16px] font-[500] leading-[19.36px]  ">Overview</Text>
                            <View className="bg-[#F5F5F5] w-[79px] h-[22px] rounded-[5px] justify-center items-center">
                              <Text className="text-[#000000B2] text-[10px] leading-[12.1px] ">This Month</Text>
                            </View>
                        </View>
                        <View className="mt-[24px] h-[39px] justify-between">
                            <Text className="text-[#00000099] text-[11px] font-[400] ">Revenue</Text>
                            <View className="flex-row  items-center ">
                                <Text className="text-[#000000E5] leading-[21.78px] text-[18px] font-[500] ">₦3,945,182.57</Text>
                                <View className="bg-[#6B70EB33] w-[34px] h-[16px] rounded-[20px] justify-center items-center  ml-[18px]">
                                    <Text className="text-[#4B51EF] text-[8px] leading-[9.68px] ">0%</Text>
                                </View>
                            </View>
                        </View>
                         <View className="mt-[20px] h-[39px] justify-between">
                            <Text className="text-[#00000099] text-[11px] font-[400] ">Orders</Text>
                            <View className="flex-row  items-center ">
                                <Text className="text-[#000000E5] leading-[21.78px] text-[18px] font-[500] ">1,645</Text>
                                <View className="bg-[#FF000033] w-[34px] h-[16px] rounded-[20px] justify-center items-center  ml-[18px]">
                                    <Text className="text-[#FF2E2E] text-[8px] leading-[9.68px] ">0%</Text>
                                </View>
                            </View>
                        </View>
                    </View>


                    <View className="min-h-[246px] ">
                        <View className="mt-[20px] mx-[19px] flex-row justify-between ">
                            <Text className="text-[16px] font-[500] ">Recent Orders</Text>
                            <Text className="text-[12px] leading-[14.52px]  ">See all</Text>
                        </View>

                        <View className="mt-[15px] mx-[19px] ">
                            <View className="mx-auto items-center mt-[60] h-[24px] justify-between w-[256px]">
                                <Text className="font-[500] text-[12px] leading-[14.52px] text-center">No order yet</Text>
                                <Text className="text-[#00000099] text-[10px] font-[400] leading-[12.1px]  text-center">You haven&apos;t received an order yet. Orders will be listed here once they come in</Text>
                            </View>
                            {/* <View className="border border-[#EFEFEF] rounded-[7px] h-[64px] bg-white flex-row items-center p-2">
                                 <Image source={OrderPics}/>
                                <View>
                                    <Text className="text-[14px] font-[400] leading-[16.94px]  ">John Davidson</Text>
                                    <View className='flex-row '>
                                        <Text>₦240,000</Text>
                                        <Text>12th April, 2024</Text>
                                        <Text className="text-[] ">pending</Text>
                                    </View>
                                </View>
                            </View> */}
                        </View>
                    </View>

                    <View className="min-h-[300px] mx-[19px]">
                    <View className="mt-[20px] flex-row justify-between  ">
                            <Text className="text-[16px] font-[500] ">Popular products</Text>
                            <Text className="text-[12px] leading-[14.52px]  ">See all</Text>
                        </View>

                        <View className="mx-auto items-center mt-[60] h-[32px] justify-between">
                            <Text className="font-[500] text-[12px] leading-[14.52px] text-center">No product to display</Text>
                            <Text className="text-[#00000099] text-[10px] font-[400] leading-[12.1px] ">Products hasn&apos;t been added to any shop front</Text>
                        </View>
                    </View>
                </ScrollView>
            </View>
           
        </SafeAreaView>
     );
}
 
export default HomeScreen;
