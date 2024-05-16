import { View, Text, SafeAreaView,  Platform, ScrollView, Image, StatusBar, TouchableOpacity } from "react-native";

import RecentOrder from "../../Component/HomeUi/RecentOrder";
import PopularProducts from "../../Component/HomeUi/PopularProducts";

const Logo = require('../../Assets/waabotLogo.png')
const NotificationLogo = require('../../Assets/NotificationImg.png')
const sideArrow = require('../../Assets/Vector (9).png')
const downArrow = require('../../Assets/DownArrow.png')
const PercentArrowdon = require('../../Assets/ArrowDown.png')
const PercentArrowUp = require('../../Assets/ArrowUp.png')


const HomeScreen = ({navigation}) => {

    return ( 
        <SafeAreaView className="bg-[#F7F7F7] flex-1">
        
            <StatusBar backgroundColor={'#F7F7F7'} barStyle={'dark-content'}/>
            <View className={`${Platform.OS === 'android' ? 'mt-[10px]':'undefined'}`}>

               <View className="flex-row mx-[20px] justify-between items-center py-3">   
                 <Image source={Logo}/>
                    <TouchableOpacity onPress={() => navigation.navigate('NotificationS')} className="bg-white h-[40px] w-[40px] rounded-full justify-center items-center ">
                        <Image source={NotificationLogo} />
                        <View  className="bg-[#FF0000] h-[14px] w-[13px] rounded-full justify-center items-center absolute right-0 mr-[7] mt-[5px] top-0 ">
                           <Text className="text-white text-[8px]">10</Text>
                        </View >
                    </TouchableOpacity>
                </View>

                <ScrollView className="">
                    <View className="bg-white h-[186px] rounded-[10px] mx-[19px] mt-[2px] border border-[#EFEFEF] p-3">
                        <View className="flex-row justify-between ">
                             <Text className="text-[16px] font-[500] leading-[19.36px] ">Overview</Text>
                            <View className="bg-[#F5F5F5] w-[79px] h-[22px] rounded-[5px] justify-evenly items-center flex-row ">
                              <Text className="text-[#000000B2] text-[10px] leading-[12.1px] ">This Month</Text>
                              <Image source={downArrow}/>
                            </View>
                        </View>
                        <View className="mt-[24px] h-[39px] justify-between">
                            <Text className="text-[#00000099] text-[11px] font-[400] ">Revenue</Text>
                            <View className="flex-row  items-center ">
                                <Text className="text-[#000000E5] leading-[21.78px] text-[18px] font-[500] ">₦3,945,182.57</Text>
                                <View className="bg-[#6B70EB33] rounded-[20px] justify-center items-center ml-[18px] flex-row px-[7px] py-[3px]">
                                    <Text className="text-[#4B51EF] text-[8px] leading-[9.68px] ">0%</Text>
                                    <Image source={PercentArrowUp}/>
                                </View>
                            </View>
                        </View>

                         <View className="mt-[20px] h-[39px] justify-between">
                            <Text className="text-[#00000099] text-[11px] font-[400] ">Orders</Text>
                            <View className="flex-row  items-center ">
                                <Text className="text-[#000000E5] leading-[21.78px] text-[18px] font-[500] ">1,645</Text>
                                <View className="bg-[#FF000033] px-[7px] py-[3px]  rounded-[20px] justify-center items-center  ml-[18px] flex-row ">
                                    <Text className="text-[#FF2E2E] text-[8px] leading-[9.68px] ">0%</Text>
                                    <Image source={PercentArrowdon}/>
                                </View>
                            </View>
                        </View>
                    </View>


                    <View className="min-h-[246px] ">
                        <View className="mt-[20px] mx-[19px] flex-row justify-between ">
                            <Text className="text-[16px] font-[500] ">Recent Orders</Text>
                            <View className="flex-row items-center w-[52.5px] justify-between ">
                              <Text className="text-[12px] leading-[14.52px]  ">See all</Text>
                              <Image source={sideArrow}/>
                            </View>                        
                            </View>

                        <View className="mt-[10px] mx-[19px] ">
                           <RecentOrder/>
                        </View>
                    </View>

                    <View className="min-h-[300px] mx-[19px]">
                    <View className="mt-[20px] flex-row justify-between  ">
                            <Text className="text-[16px] font-[500] ">Popular products</Text>
                            <View className="flex-row items-center w-[52.5px] justify-between ">
                              <Text className="text-[12px] leading-[14.52px]  ">See all</Text>
                              <Image source={sideArrow}/>
                            </View>
                        </View>
                        
                        <PopularProducts/>
                        
                    </View>
                </ScrollView>
            </View>
            {/* {openNotification && (
             <NotificationScreen
                setOpenNotification={setOpenNotification}
                openNotification={openNotification}
              />
        )} */}
        </SafeAreaView>
     );
}
 
export default HomeScreen;
