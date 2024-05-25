import { View, Image, Pressable} from "react-native";

import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import { useNavigation } from "@react-navigation/native";

import NoData from "../../Common/NoData";


const notIcon = require('../../Assets/Icons/Vector (11).png')
const DelayedDelIcon = require('../../Assets/Icons/DelayedDeliveryImg.png')

 const isData = true 
const RenderNotificationData = () => {

    const navigation = useNavigation();

    return ( 
        <View className="mt-[20px] mx-[20px]">
            <SmallText>Today</SmallText>
            <Pressable onPress={() => navigation.navigate('CustomerC')} className="border border-[#EFEFEF] rounded-[7px] h-[77px]  mt-[10] py-[10px] px-2">
                <View className="flex-row mx-1 justify-between">
                  <View className="h-[30px] w-[30px] rounded-[5px] items-center justify-center bg-[#4B51EF26] ">
                     <Image source={notIcon} />
                  </View>

                  <View className="flex-col ml-[10] w-[89%]">
                    <View className="flex-row justify-between items-center  ">
                        <View className="flex-row items-center ">
                            <CustomText className="text-[#000000E5] text-[12px] font-[500] leading-[14.52px] ">Levi interiors has a new orders</CustomText>
                            <View className="w-[5] h-[5] rounded-full bg-[#3BB855] ml-[8]"></View>
                        </View>
                        <View className="items-end">
                            <SmallText className="text-[12px] text-[#00000099] text-right">2hr</SmallText>
                        </View>
                    </View>
                    
                    <View className="max-w-[270px] w-full mt-[6]">
                        <SmallText className=" text-[#00000099] text-[12px] leading-[14.52px] ">Emmanuel has made an order for 2 products for N495,500</SmallText>
                    </View>
                  </View>
                </View>
            </Pressable>


            <Pressable onPress={() => navigation.navigate('CustomerC')} className="border border-[#EFEFEF] rounded-[7px] min-h-[86px] mt-[10] py-[10px] px-2 ">
                <View className="flex-row mx-1 justify-between ">
                  <View className="h-[30px] w-[30px] rounded-[5px] items-center justify-center bg-[#FF000026] ">
                     <Image source={DelayedDelIcon} />
                  </View>

                  <View className="flex-col ml-[10] w-[89%]">
                    <View className="flex-row justify-between items-center  ">
                        <View className="flex-row items-center ">
                            <CustomText className="text-[#000000E5] text-[12px] font-[500] leading-[14.52px] ">Customer complaint</CustomText>
                            <View className="w-[5] h-[5] rounded-full bg-[#3BB855] ml-[8]"></View>
                        </View>
                        <View className="items-end">
                            <SmallText className="text-[12px] text-[#00000099] text-right">2hr</SmallText>
                        </View>
                    </View>
                    
                    <View className="max-w-[270px] w-full mt-[6]">
                        <SmallText className=" text-[#00000099] text-[12px] leading-[14.52px] ">Matthew placed a complaint for order <SmallText className="text-black">#4589</SmallText> </SmallText>
                    </View>

                    <View className="bg-[#FF000033] rounded-[20px] w-[83px] h-[20px] justify-center items-center  mt-[10px] ">
                        <SmallText className="text-[#FF0000] leading-[9.68px] text-[8px]  ">Delayed delivery</SmallText>
                    </View> 
                  </View>
                </View>
            </Pressable>

        <View className=" mt-[160px]">
            {/* <NoData
              label={"No notifications"}
              noStore={"No notifications yet. You will receive notifications once your stores becomes active"} 
            /> */}
        </View>
        
        </View>
     );
}
 
export default RenderNotificationData;