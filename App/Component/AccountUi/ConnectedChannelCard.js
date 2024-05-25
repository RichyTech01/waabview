import { View, Text, Image, Pressable} from "react-native";

import SmallText from "../../Common/SmallText";
import Telegram from '../../Assets/Svg/Telegram.svg'

const CopyImg = require('../../Assets/Icons/CopyImg.png')

const ConnectedChannelCard = ({ handleOpen}) => {
    return ( 
        <View className="h-[132] w-[179] rounded-[8px] border border-[#EFEFEF] ">
            <Pressable onPress={handleOpen} >
                <View className="flex-row items-center p-[9]">
                    <Telegram height="30" width="30" />
                    <SmallText className="ml-2 ">Telegram</SmallText>
                </View>

                <View className="h-[34px] justify-between pl-[9] ">
                    <Text className="text-[#000000CC] text-[18px] leading-[21.78px] " style={{fontFamily:'Inter-SemiBold'}}>58</Text>
                    <SmallText className="text-[#00000080] text-[10px] leading-[12.1px] ">contacts</SmallText>
                </View>
            </Pressable>
            <View className="border-t-[0.5px] border-[#E0E0E0] mt-3 px-2 ">
                <View className="flex-row justify-between items-center h-[14] my-[10]">
                  <SmallText className="text-[10px] leading-[12.1px] ">https://t.me/Josh_bot </SmallText>
                  <Image source={CopyImg}/>
                </View>
            </View>
        </View>
     );
}
 
export default ConnectedChannelCard;