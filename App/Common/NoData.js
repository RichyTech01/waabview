import { View, Text, } from "react-native";

const NoData = ({label, noStore}) => {
    return ( 
        <View className="mx-[20px] ">
        <View className="h-[54px] w-[236px] items-center mx-auto justify-between">
            <Text className="font-[500] text-[16px] leading-[19.36px] text-center">{label}</Text>
            <Text className=" text-center text-[12px] leaing-[14.52px] text-[#00000099]">{noStore}</Text>
        </View>
       </View>
     );
}
 
export default NoData;