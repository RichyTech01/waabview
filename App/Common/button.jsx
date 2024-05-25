import { View, TouchableOpacity  } from "react-native";
import CustomText from "./CustomText";

const Button = ({name, onPress }) => {
    return ( 
        <View>
            <TouchableOpacity onPress={onPress} className="h-[50px] bg-[#3BB855] mx-[18px] justify-center items-center rounded-[10px] mt-[38px] font" >
                <CustomText className="font-[500] text-[14px] leading-[16.94px] text-white">{name}</CustomText>
            </TouchableOpacity>
        </View>
     );
}
 
export default Button;