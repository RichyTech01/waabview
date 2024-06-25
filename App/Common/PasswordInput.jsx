import { TextInput, View,Pressable } from "react-native";
import { useState } from "react";
import CustomText from "./CustomText";
import EyeImg from "../Assets/Svg/EyeImg.svg"
import EyeOpen from "../Assets/Svg/EyeOpen.svg"

const PasswordInput = ({label, value, onChangeText, placeholder, }) => {

   const [isFocused, setIsFocused] = useState(false)
   
   const [showPassword, setShowPassowrd] = useState(false)

   const handleShowPassword = () => {
    setShowPassowrd((prev)=> !prev)
   }

    return ( 
         <View className=" h-[72px] justify-between mx-[18px]">
            <CustomText className="text-[12px] leading-[14.52px] transition-all text-[#1E1E1E] opacity-80">{label}</CustomText>
            <View className="flex-row items-center ">
                <TextInput 
                    className={`flex-1 border h-[50px] pl-3 pr-8 rounded-[7px] ${isFocused ? 'border-[#3BB855] bg-white':'border-[#DDDCE6] bg-[#F0EFF4]'}`}
                    placeholderTextColor={"#0000004D"}
                    placeholder={placeholder}
                    onBlur={() => setIsFocused(false)}
                    onFocus={() => setIsFocused(true)}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={showPassword ? false : true}
                    autoCorrect={false}
                />
              <Pressable onPress={handleShowPassword} className="absolute right-0 h-full justify-center w-10 items-center  ">
                {showPassword ? <EyeOpen/> : <EyeImg/>}                 
              </Pressable>
            </View>

        </View>
     );
}
 

export default PasswordInput;

