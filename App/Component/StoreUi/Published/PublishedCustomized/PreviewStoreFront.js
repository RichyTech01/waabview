import { View,  Pressable,  } from "react-native";

import CustomText from "../../../../Common/CustomText";

const PreviewStoreFront = () => {
    return ( 
        <View>
           <View>
                <View className="bg-[#EFEFEF] w-[130px] h-[31px] rounded-[5px] justify-center items-center ">
                    <CustomText className="text-[12px] font-[500] leading-[14.52px] ">Preview Storefront</CustomText>
                </View>
                <View>
                    <View></View>
                </View>
           </View>

            <View className="h-[440px] rounded-[15px] bg-[#EB5F5F] mt-[25px]">
                
            </View>
        </View>
     );
}
 
export default PreviewStoreFront;

