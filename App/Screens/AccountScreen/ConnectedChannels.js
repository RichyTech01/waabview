import { View, SafeAreaView, Image, Pressable, ScrollView, Modal } from "react-native";
import { useState } from "react";

import ConnectChannels from "../../Modals/AccountScreenModal/ConnectChannelsModal";
import ConnectedChannelCard from "../../Component/AccountUi/ConnectedChannelCard";
import ConnectedChannelsDetails from "../../Modals/AccountScreenModal/connectedChannelsDetails";

import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import Header from "../../Common/Header";
import Telegram from '../../Assets/Svg/Telegram.svg'
import Facebook from '../../Assets/Svg/Facebook.svg'
import Instagram from '../../Assets/Svg/Instagram.svg'
import Whatsapp from '../../Assets/Svg/Whatsapp.svg'


const arrowRight = require('../../Assets/Icons/Vector (9).png')

const ConnectedChannels = () => {

    const [isOpenTelegram, setisOpenTelegram] = useState(false);

    const handleOpenTelegramModal = () => {
        setisOpenTelegram(!isOpenTelegram)
    }

    const [isOpenTelegramChannel, setIsOpenTelegramChannel] = useState(false);

    const handleOpenTelegramChannelModal = () => {
        setIsOpenTelegramChannel(!isOpenTelegramChannel)
    }

    return ( 
        <SafeAreaView className="flex-1 bg-white ">
                <View>
                    <Header label={"Connected Channels"}/>
                </View>

            <ScrollView className="mx-[20px] mt-[20]">
                {/* <View className=" border border-[#EFEFEF] h-[114] justify-center items-center rounded-[10px]"> 
                    <View className="h-[52px] justify-between max-w-[282px] items-center">
                        <SmallText className="text-[16px] leading-[16.94px] ">No channel connected</SmallText>
                        <SmallText className="text-[#00000080] text-[12px] leading-[14.52px] text-center">No channel is connected to your account, select a channel below to connect</SmallText>
                    </View>
                </View> */}

                <View>
                    <ConnectedChannelCard
                      handleOpen={handleOpenTelegramChannelModal}
                      setIsOpenTelegramChannel={setIsOpenTelegramChannel}
                      isOpenTelegramChannel={isOpenTelegramChannel}
                    />
                </View>

                <View className="mt-8">
                    <CustomText className="text-[12px] leading-[14.52px] mb-3">select channel to connect</CustomText>
                 <View className=" border border-[#EFEFEF] rounded-[11px] px-[15] ">
                        <Pressable className="flex-row items-center justify-between " onPress={handleOpenTelegramModal}>
                            <View className="w-[11%] h-[62.75px] justify-center ">
                                <View className="w-[30] h-[30] ">
                                  <Telegram />
                                </View>
                            </View>

                        <View className=" flex-col w-[89%] border-b border-b-[#EFEFEF] h-[62.75px] justify-center">
                            <View className="flex-row items-center justify-between ">
                                <SmallText className="text-[12px] leading-[14.52px]  ">Telegram</SmallText>
                                <Image source={arrowRight}/>
                            </View>
                        </View>
                    </Pressable>

                    <Pressable className="flex-row items-center justify-between " >
                            <View className="w-[11%] h-[62.75px] justify-center ">
                                <View className="w-[30] h-[30] ">
                                    <Facebook/>
                                </View>
                            </View>

                        <View className=" flex-col w-[89%] border-b border-b-[#EFEFEF] h-[62.75px] justify-center ">
                            <View className="flex-row items-center justify-between ">
                                <SmallText className="text-[12px] leading-[14.52px]  ">Facebook</SmallText>
                                <Image source={arrowRight}/>
                            </View>
                        </View>
                    </Pressable>

                    <Pressable className="flex-row items-center justify-between " >
                            <View className="w-[11%] h-[62.75px] justify-center ">
                                <View className="w-[30] h-[30] ">
                                    <Instagram/>
                                </View>
                            </View>

                        <View className=" flex-col w-[89%] border-b border-b-[#EFEFEF] h-[62.75px] justify-center ">
                            <View className="flex-row items-center justify-between ">
                                <SmallText className="text-[12px] leading-[14.52px]  ">Instagram</SmallText>
                                <Image source={arrowRight}/>
                            </View>
                        </View>
                    </Pressable>

                    <Pressable className="flex-row items-center justify-between " >
                            <View className="w-[11%] h-[62.75px] justify-center ">
                                <View className="w-[30] h-[30] ">
                                    <Whatsapp/>
                                </View>
                            </View>

                        <View className=" flex-col w-[89%] h-[62.75px] justify-center ">
                            <View className="flex-row items-center justify-between ">
                                <SmallText className="text-[12px] leading-[14.52px]  "> Whatsapp</SmallText>
                                <Image source={arrowRight}/>
                            </View>
                        </View>
                    </Pressable>

                    </View>
                </View>
            </ScrollView>

            {isOpenTelegram&& (
               <View>
                  <ConnectChannels
                    setisOpenTelegram={setisOpenTelegram}
                    isOpenTelegram={isOpenTelegram}
                  />
               </View>
            )}
           {isOpenTelegramChannel &&(
              <ConnectedChannelsDetails
                  setOpen={setIsOpenTelegramChannel}
                  Open={isOpenTelegramChannel}
              />
           )}
            
        </SafeAreaView>
     );
}
 
export default ConnectedChannels;