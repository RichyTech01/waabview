import { View, TouchableOpacity  } from "react-native";
import CustomText from "./CustomText";

const Button = ({name, onPress, disabled }) => {
    return ( 
        <View>
            <TouchableOpacity disabled={disabled} onPress={onPress} className={`${disabled? 'opacity-60' :''} h-[50px] bg-[#3BB855] mx-[18px] justify-center items-center rounded-[10px] mt-[38px] font `} >
                <CustomText className=" text-[14px] leading-[16.94px] text-white">{name}</CustomText>
            </TouchableOpacity>
        </View>
     );
}
 
export default Button;