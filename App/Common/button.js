import { View, Text, TouchableOpacity  } from "react-native";

const Button = ({name, onPress }) => {
    return ( 
        <View>
            <TouchableOpacity onPress={onPress} className="h-[50px] bg-[#3BB855] mx-[18px] justify-center items-center rounded-[10px] mt-[38px]" >
                <Text className="font-[500] text-[14px] leading-[16.94px] text-white">{name}</Text>
            </TouchableOpacity>
        </View>
     );
}
 
export default Button;