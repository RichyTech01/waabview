import { View, Pressable} from "react-native";


import SmallText from "../../Common/SmallText";
import { CommonActions } from "@react-navigation/native";
import CustomText from "../../Common/CustomText";

import BackArrow from '../../Assets/Svg/ChatBack.svg'
import CallIcon from '../../Assets/Svg/ChatCall.svg'

const ChatHeader = ({navigation, name}) => {
    return ( 
        <View className="h-[56] justify-center mx-[20] border-b-[#EFEFEF] border-b x">
          <View className="flex-row items-center justify-between ">
            <View className="flex-row items-center space-x-2 w-[50%] bg-blac">
                <Pressable className="h-[56] w-4 justify-center " onPress={() => navigation.dispatch(CommonActions.goBack())}>
                   <BackArrow />
                </Pressable>

                <View className="flex-row items-center">
                    <View className="w-[40] h-[40] rounded-full bg-blue-400"/>
                    <View className="h-[32] justify-between ml-2 ">
                        <SmallText className="text-[14px] leading-[16.94px] ">{name}</SmallText>
                        <SmallText className="text-[#00000080] text-[10px] leading-[12.1px]">From Telegram</SmallText>
                    </View>
                </View>
            </View>

            <View className="w-[50%] items-end">
            <View className="bg-[#FAFAFA] h-[30] rounded-full w-[30] justify-center items-center">
                <CallIcon />
            </View>
            </View>
           
            </View>
        </View>
     );
}
 
export default ChatHeader;