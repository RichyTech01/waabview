import { View, SafeAreaView,  Platform, ScrollView, Image, StatusBar, TouchableOpacity, Pressable } from "react-native";

import { useState } from "react";

import WaabotLogo from '../../Assets/Svg/WaabotLogo.svg'
import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import RecentOrder from "../../Component/HomeUi/RecentOrder";
import PopularProducts from "../../Component/HomeUi/PopularProducts";
import AccoundOverView from "../../Modals/HomescrenModal/AccoundOverView";

const NotificationLogo = require('../../Assets/Icons/NotificationImg.png')
const sideArrow = require('../../Assets/Icons/Vector (9).png')
const downArrow = require('../../Assets/Icons/DownArrow.png')
const PercentArrowdon = require('../../Assets/Icons/ArrowDown.png')
const PercentArrowUp = require('../../Assets/Icons/ArrowUp.png')


const HomeScreen = ({navigation}) => {
    const [overViewModal, setOverViewModal] = useState(false)

    const handleOpenModal = () => {
        setOverViewModal(!overViewModal)
    }
  
    return ( 
        <SafeAreaView className="bg-[#F7F7F7] flex-1 ">
        
            <StatusBar backgroundColor={'#F7F7F7'} barStyle={'dark-content'}/>
            <View className={`${Platform.OS === 'android' ? 'mt-[8px]':undefined}`}>

               <View className="flex-row mx-[20px] justify-between items-center pb-2">   
               <WaabotLogo />
                    <TouchableOpacity onPress={() => navigation.navigate('NotificationS')} className="bg-white h-[40px] w-[40px] rounded-full justify-center items-center ">
                        <Image source={NotificationLogo} />
                        <View  className="bg-[#FF0000] h-[14px] w-[13px] rounded-full justify-center items-center absolute right-0 mr-[7] mt-[5px] top-0 ">
                           <SmallText className="text-white text-[8px] ">10</SmallText>
                        </View >
                    </TouchableOpacity>
                </View>

                    
                <ScrollView className="">
                <View className="pb-[55]">

                    <View className="bg-white h-[186px] rounded-[10px] mx-[19px] mt-[2px] border border-[#EFEFEF] p-3">
                        <View className="flex-row justify-between ">
                             <CustomText className="text-[16px] leading-[19.36px] ">Overview</CustomText>
                            <Pressable onPress={handleOpenModal} className="bg-[#F5F5F5] w-[79px] h-[22px] rounded-[5px] justify-evenly items-center flex-row ">
                              <SmallText className="text-[#000000B2] text-[10px] leading-[12.1px] ">This Month</SmallText>
                              <Image source={downArrow}/>
                            </Pressable >
                        </View>
                        <View className="mt-[24px] h-[39px] justify-between">
                            <SmallText className="text-[#00000099] text-[11px] font-[400] ">Revenue</SmallText>
                            <View className="flex-row  items-center ">
                                <CustomText className="text-[#000000E5] leading-[21.78px] text-[18px] font-[500] ">₦3,945,182.57</CustomText>
                                <View className="bg-[#6B70EB33] rounded-[20px] justify-center items-center ml-[18px] flex-row px-[7px] py-[3px]">
                                    <SmallText className="text-[#4B51EF] text-[8px] leading-[9.68px] ">0%</SmallText>
                                    <Image source={PercentArrowUp}/>
                                </View>
                            </View>
                        </View>

                         <View className="mt-[20px] h-[39px] justify-between">
                            <SmallText className="text-[#00000099] text-[11px] font-[400] ">Orders</SmallText>
                            <View className="flex-row  items-center ">
                                <CustomText className="text-[#000000E5] leading-[21.78px] text-[18px] font-[500] ">1,645</CustomText>
                                <View className="bg-[#FF000033] px-[7px] py-[3px]  rounded-[20px] justify-center items-center  ml-[18px] flex-row ">
                                    <SmallText className="text-[#FF2E2E] text-[8px] leading-[9.68px] ">0%</SmallText>
                                    <Image source={PercentArrowdon}/>
                                </View>
                            </View>
                        </View>
                    </View>


                    <View className="min-h-[246px] ">
                        <View className="mt-[20px] mx-[19px] flex-row justify-between ">
                            <CustomText className="text-[16px] font-[500] ">Recent Orders</CustomText>
                            <Pressable onPress={() => navigation.navigate('PublishedStoreDetailsS', {category:"Orders"})} className="flex-row items-center w-[52.5px] justify-between ">
                              <SmallText className="text-[12px] leading-[14.52px]  ">See all</SmallText>
                              <Image source={sideArrow}/>
                            </Pressable>                        
                            </View>

                        <View className="mt-[10px] mx-[19px] ">
                           <RecentOrder/>
                        </View>
                    </View>

                    <View className="min-h-[300px] mx-[19px]">
                    <View className="mt-[20px] flex-row justify-between  ">
                            <CustomText className="text-[16px] font-[500] ">Popular products</CustomText>
                            <Pressable onPress={() => navigation.navigate('PublishedStoreDetailsS', {category:'Products'})} className="flex-row items-center w-[52.5px] justify-between ">
                              <SmallText className="text-[12px] leading-[14.52px]  ">See all</SmallText>
                              <Image source={sideArrow}/>
                            </Pressable>
                        </View>
                        
                        <PopularProducts/>
                        
                    </View>
                </View>
                </ScrollView>
            </View>
            {/* {openNotification && (
             <NotificationScreen
                setOpenNotification={setOpenNotification}
                openNotification={openNotification}
              />
        )} */}
        {overViewModal && (
           <AccoundOverView
             setOverViewModal={setOverViewModal}
             overViewModal={overViewModal}
           />
        )}
        </SafeAreaView>
     );
}
 
export default HomeScreen;
