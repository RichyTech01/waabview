import { View, Image, Pressable } from "react-native";

import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import WaabotError from "../../Errors/WaabotError";
import { useNavigation } from "@react-navigation/native";
import ApiLogout from "../../Api/Auths/ApiLogout"
import { clearTokens } from "../../Utils/Storage";


const SettingsImg = require('../../Assets/Icons/settingsIcon.png')
const arrowRight = require('../../Assets/Icons/Vector (9).png')
const LogoutImg = require('../../Assets/Icons/logout.png')
const NotificationImg = require('../../Assets/Icons/notification.png')
const EditAccountImg = require('../../Assets/Icons/EditAccountDetails.png')
const OverviewImg = require('../../Assets/Icons/OverView.png')

const AccountOptionsUi = () => {

    const navigation = useNavigation();

    const handleLogout = async () => {
      try {
          const response = await clearTokens()
         {response && navigation.navigate('LogIn')}
         if (!response) {
            console.log('error')
         }
      } catch (error) {
          console.log(error.message)
             throw new WaabotError(error.message)
      }
  }

    return ( 
        <View className="mt-[40] ">
            <View className="h-[251px] border border-[#EFEFEF] px-[15px] rounded-[11px] ">
                <Pressable className="flex-row items-center justify-between  " onPress={()=> navigation.navigate('ConnectedC')}>
                     <View className="w-[11%] h-[62.75px] justify-center ">
                        <View className="bg-[#5F8EEB33] rounded-full w-[30px] h-[30px] justify-center items-center ">
                          <Image source={SettingsImg} />
                        </View>
                     </View>

                   <View className=" flex-col w-[89%] border-b border-b-[#EFEFEF] h-[62.75px] justify-center ">
                      <View className="flex-row items-center justify-between ">
                         <SmallText className="text-[12px] leading-[14.52px]  ">Connected channels</SmallText>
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
                         <SmallText className="text-[12px] leading-[14.52px]  ">Account overview</SmallText>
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
                         <SmallText  className="text-[12px] leading-[14.52px]  ">Edit account detials</SmallText>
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
                         <SmallText className="text-[12px] leading-[14.52px]  ">Notifications</SmallText>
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
                         <SmallText className="text-[12px] leading-[14.52px]  "> Disable account</SmallText>
                         <Image source={arrowRight}/>
                     </View>
                   </View>
                </Pressable>

                <Pressable className="flex-row items-center justify-between " onPress={clearTokens}>
                     <View className="w-[11%] h-[62.75px] justify-center ">
                        <View className="bg-[#FF000033] rounded-full w-[30px] h-[30px] justify-center items-center ">
                          <Image source={LogoutImg} />
                        </View>
                     </View>

                   <View className=" flex-col w-[89%] h-[65.5px] justify-center">
                      <View className="flex-row items-center justify-between ">
                         <SmallText className="text-[12px] leading-[14.52px] text-[#FF0000]">Logout</SmallText>
                         <Image source={arrowRight}/>
                     </View>
                   </View>
                </Pressable>
          </View>
        </View>
     );
}
 
export default AccountOptionsUi;
