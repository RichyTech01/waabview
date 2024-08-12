import { View,  } from "react-native";
import CustomText from "./CustomText";
import SmallText from "./SmallText";

const NoData = ({label, noStore}) => {
    return ( 
        <View className="mx-[20px] mt-16 ">
        <View className="h-[54px] w-[236px] items-center mx-auto justify-between">
            <CustomText  className="font-[500] text-[16px] leading-[19.36px] text-center">{label}</CustomText >
            <SmallText  className=" text-center text-[12px] leaing-[14.52px] text-[#00000099]">{noStore}</SmallText >
        </View>
       </View>
     );
}
 
export default NoData;