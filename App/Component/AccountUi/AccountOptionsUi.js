import { View, Text, Image, Pressable } from "react-native";

import { useNavigation } from "@react-navigation/native";

const SettingsImg = require('../../Assets/settingsIcon.png')
const arrowRight = require('../../Assets/Vector (9).png')
const LogoutImg = require('../../Assets/logout.png')
const NotificationImg = require('../../Assets/notification.png')
const EditAccountImg = require('../../Assets/EditAccountDetails.png')
const OverviewImg = require('../../Assets/OverView.png')

const AccountOptionsUi = () => {

    const navigation = useNavigation();

    return ( 
        <View className="mt-[40] ">
            <View className="h-[251px] border border-[#EFEFEF] px-[15px] rounded-[11px] ">
                <Pressable className="flex-row items-center justify-between  ">
                     <View className="w-[11%] h-[62.75px] justify-center ">
                        <View className="bg-[#5F8EEB33] rounded-full w-[30px] h-[30px] justify-center items-center ">
                          <Image source={SettingsImg} />
                        </View>
                     </View>

                   <View className=" flex-col w-[89%] border-b border-b-[#EFEFEF] h-[62.75px] justify-center">
                      <View className="flex-row items-center justify-between ">
                         <Text className="text-[12px] leading-[14.52px]  ">Connected channels</Text>
                         <Image source={arrowRight}/>
                     </View>
                   </View>
                </Pressable>

                <Pressable onPress={() => navigation.navigate('AccountOverviewS')} className="flex-row items-center justify-between  ">
                     <View className="w-[11%] h-[62.75px] justify-center ">
                        <View className="bg-[#5F8EEB33] rounded-full w-[30px] h-[30px] justify-center items-center ">
                          <Image source={OverviewImg} />
                        </View>
                     </View>

                   <View className=" flex-col w-[89%] border-b border-b-[#EFEFEF] h-[62.75px] justify-center">
                      <View className="flex-row items-center justify-between ">
                         <Text className="text-[12px] leading-[14.52px]  ">Account overview</Text>
                         <Image source={arrowRight}/>
                     </View>
                   </View>
                </Pressable>

                <Pressable onPress={() => navigation.navigate('EditAccountS')} className="flex-row items-center justify-between  ">
                     <View className="w-[11%] h-[62.75px] justify-center ">
                        <View className="bg-[#A7F9B8] rounded-full w-[30px] h-[30px] justify-center items-center ">
                          <Image source={EditAccountImg} />
                        </View>
                     </View>

                   <View className=" flex-col w-[89%] border-b border-b-[#EFEFEF] h-[62.75px] justify-center">
                      <View className="flex-row items-center justify-between ">
                         <Text  className="text-[12px] leading-[14.52px]  ">Edit account detials</Text>
                         <Image source={arrowRight}/>
                     </View>
                   </View>
                </Pressable>

                <Pressable onPress={() => navigation.navigate('AccountNotificationsS')} className="flex-row items-center justify-between  ">
                     <View className="w-[11%] h-[62.75px] justify-center ">
                        <View className="bg-[#72FF316B] rounded-full w-[30px] h-[30px] justify-center items-center ">
                          <Image source={NotificationImg} />
                        </View>
                     </View>

                   <View className=" flex-col w-[89%] h-[62.75px] justify-center">
                      <View className="flex-row items-center justify-between ">
                         <Text className="text-[12px] leading-[14.52px]  ">Notifications</Text>
                         <Image source={arrowRight}/>
                     </View>
                   </View>
                </Pressable>
          </View>


          <View className="h-[131px] border border-[#EFEFEF] mt-[20px] rounded-[11px] px-[15px]">
          <Pressable className="flex-row items-center justify-between  ">
                     <View className="w-[11%] h-[62.75px] justify-center ">
                        <View className="bg-[#5F8EEB33] rounded-full w-[30px] h-[30px] justify-center items-center ">
                          <Image source={SettingsImg} />
                        </View>
                     </View>

                   <View className=" flex-col w-[89%] border-b border-b-[#EFEFEF] h-[65.5px] justify-center">
                      <View className="flex-row items-center justify-between ">
                         <Text className="text-[12px] leading-[14.52px]  "> Disable account</Text>
                         <Image source={arrowRight}/>
                     </View>
                   </View>
                </Pressable>

                <Pressable className="flex-row items-center justify-between ">
                     <View className="w-[11%] h-[62.75px] justify-center ">
                        <View className="bg-[#FF000033] rounded-full w-[30px] h-[30px] justify-center items-center ">
                          <Image source={LogoutImg} />
                        </View>
                     </View>

                   <View className=" flex-col w-[89%] h-[65.5px] justify-center">
                      <View className="flex-row items-center justify-between ">
                         <Text className="text-[12px] leading-[14.52px] text-[#FF0000]">Logout</Text>
                         <Image source={arrowRight}/>
                     </View>
                   </View>
                </Pressable>
          </View>
        </View>
     );
}
 
export default AccountOptionsUi;
