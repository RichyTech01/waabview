import { View, Text, Platform, Image, Pressable,  } from "react-native";
import { CommonActions } from "@react-navigation/native";
import CustomText from "./CustomText";

import { useNavigation } from "@react-navigation/native";

const Header = ({label, onPress}) => {
    const navigation = useNavigation();
    const backArrow = require('../Assets/Icons/backArrow.png')

    return (
        <View className={`mx-[20px] flex-row items-center py-[10] ${Platform.OS ==='android'? 'mt-[15]': " "} `}>
            <Pressable className="h-[30px] w-[30px] bg-[#F1F1F1] rounded-full justify-center items-center" onPress={() => navigation.dispatch(CommonActions.goBack())}>
                <Image source={backArrow}/>
            </Pressable>
            <CustomText className={`font-[500] text-[18px] leading-[21.78px] ml-[15]`}>{label}</CustomText>
        </View>
      );
      
}
 

export default Header;