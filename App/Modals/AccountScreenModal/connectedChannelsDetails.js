import { View, Modal, Text, Pressable, TouchableOpacity  } from "react-native";

import SmallText from "../../Common/SmallText";
import CustomText from "../../Common/CustomText";
import Telegram from '../../Assets/Svg/Telegram.svg'

const ConnectedChannelsDetails = ({Open,setOpen }) => {
    return ( 
        <Modal transparent animationType="slide" visible={Open} onRequestClose={() => setOpen(!Open)} >
            <View className="bg-[#0000004D] flex-1 justify-end ">
                <Pressable className="flex-1 " onPress={() => setOpen(!Open)} />
                <View className="bg-white rounded-t-[20px] h-[363] ">
                    <View className="h-[4px] w-[63] mx-auto mt-[10] rounded-[3px] bg-[#CACACA] "/>
                    <View className="mt-8 mx-[20px]">
                        <View className="h-[89] justify-between mx-auto">
                          <Telegram height="60" width="60"/>
                          <CustomText className="">Telegram</CustomText>
                        </View>

                        <View className="flex-row justify-between mx-[10px] mt-[30px]  ">
                            <View className="items-center justify-between h-[40px] w-1/3">
                                <Text className="text-[18px] leading-[21.78px] text-[#000000CC]" style={{fontFamily:'Inter-SemiBold'}}>58</Text>
                                <SmallText className="text-[12px] text-[#00000080]  leading-[14.52px] ">Contacts</SmallText>
                            </View>
                            <View className="items-center justify-between h-[40px] w-1/3">
                                <Text className="text-[18px] leading-[21.78px] text-[#000000CC] font-SemiBold">1,479</Text>
                                <SmallText className="text-[12px] text-[#00000080]  leading-[14.52px] ">Conversations</SmallText>
                            </View>
                            <View className="items-center justify-between h-[40px] w-1/3   ">
                                <Text className="text-[16px] leading-[21.78px] font-SemiBold text-[#000000CC]">05/04/24</Text>
                                <SmallText className="text-[12px] text-[#00000080] leading-[14.52px]">Date added</SmallText>
                            </View>
                     </View>

                     <View className="flex-row justify-between space-x-4 mt-14">
                        <TouchableOpacity className="bg-[#E9E9E9] max-w-[187px] w-[100%] h-[50] justify-center  items-center rounded-[6px] border border-[#DDDCE6]  flex-1">
                            <CustomText className="text-[#000000CC] text-[14px] leading-[16.94px] ">Disable channel</CustomText>
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-[#FB3636] max-w-[187px] w-[100%] h-[50] justify-center  items-center rounded-[6px] border border-[#FB3636] flex-1">
                            <CustomText className="text-[#FFFFFF] text-[14px] leading-[16.94px] ">Disable channel</CustomText>
                        </TouchableOpacity>
                     </View>
                    </View>
                </View>
            </View>
        </Modal>
     );
}
 
export default ConnectedChannelsDetails;