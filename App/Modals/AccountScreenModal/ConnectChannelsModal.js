import { View, Modal,Text, SafeAreaView, Pressable} from "react-native";

import SmallText from "../../Common/SmallText";
import Button from "../../Common/button";
import CustomText from "../../Common/CustomText";
import Input from '../../Common/TextInput'

const ConnectChannelsModal = ({setisOpenTelegram, isOpenTelegram}) => {
    return ( 
        <Modal transparent visible={isOpenTelegram} animationType="slide" onDismiss={()=> setisOpenTelegram(!isOpenTelegram)}>
            <View className="bg-[#0000004D] flex-1 justify-end ">
                <Pressable className="flex-1 " onPress={()=> setisOpenTelegram(!isOpenTelegram)}></Pressable>
                <View className="bg-white h-[416] rounded-t-[20px] ">
                    <View className="h-[4] w-[63px] mx-auto mt-[10] rounded-[3px] bg-[#CACACA] "></View>
                    <View className="mx-[20px]">
                       <CustomText className="text-[16px] leading-[16] mt-[18]">Connect telegram</CustomText>

                       <View className="mt-[16]">
                          <SmallText className="text-[12px] leading-[18px] ">Follow these steps to connect your telegram</SmallText>

                          <View className="h-[83] justify-between mt-[16]">
                            <View className="flex-row items-center">
                                <Text>{'\u2022'}</Text>
                                <SmallText className="leading-[18px] text-[#000000B2] text-[12px]"> Open<SmallText className="text-[#4B51EF] ">@BotFather</SmallText> in Telegram and click/start</SmallText>
                            </View>
                            <View className="flex-row items-center">
                                <Text>{'\u2022'}</Text>
                                <SmallText className="leading-[18px] text-[#000000B2] text-[12px]"> Send /newbot and follow the instruction</SmallText>
                            </View>

                            <View className="flex-row items-">
                                <Text>{'\u2022'}</Text>
                                <SmallText className="leading-[18px] text-[#000000B2] text-[12px] text-"> Once the bot is created, you will receive a message with the token. Copy token and paste it here</SmallText>
                            </View>
                          </View>                          
                       </View>
                    </View>
                     <View className="mt-[25]">
                         <Input 
                           label={"Telegram bot Token"}
                           placeholder={"Enter telegram bot token"}
                         />
                      </View>

                      <View>
                          <Button name={"Connect"} />
                      </View>
                </View>
            </View>
        </Modal>
     );
}
 
export default ConnectChannelsModal; 