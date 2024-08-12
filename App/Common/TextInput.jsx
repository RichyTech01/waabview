import { TextInput, View } from "react-native";
import { useState } from "react";
import CustomText from "./CustomText";
import SmallText from "./SmallText";

const Input = ({label, value, onChangeText, secureTextEntry, placeholder, error , keyboardType, inputMode}) => {

   const [isFocused, setIsFocused] = useState(false)

    return ( 
         <View className=" h-[72px] justify-between mx-[18px]">
            <CustomText className="text-[12px] leading-[14.52px] transition-all text-[#1E1E1E] opacity-80">{label}</CustomText>
            <TextInput 
               className={`border h-[50px] px-3 rounded-[7px] ${isFocused ? 'border-[#3BB855] bg-white':'border-[#DDDCE6] bg-[#F0EFF4]'} `}
               placeholderTextColor={"#0000004D"}
               placeholder={placeholder}
               onBlur={() => setIsFocused(false)}
               onFocus={() => setIsFocused(true)}
               value={value}
               onChangeText={onChangeText}
               secureTextEntry={secureTextEntry}
               autoCorrect={false}
               keyboardType={keyboardType}
               inputMode={inputMode}
            />
        </View>
     );
}
 

export default Input;
