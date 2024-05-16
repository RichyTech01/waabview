import { View, Text, Platform, Image, Pressable,  } from "react-native";

const Header = ({label, onPress}) => {

    const backArrow = require('../Assets/backArrow.png')

    return (
        <View className={`mx-[20px] flex-row items-center py-[5] ${Platform.OS ==='android'? '': " "} `}>
            <Pressable className="h-[30px] w-[30px] bg-[#F1F1F1] rounded-full justify-center items-center" onPress={onPress}>
                <Image source={backArrow}/>
            </Pressable>
            <Text className={`font-[500] text-[18px] leading-[21.78px] ml-[15]`}>{label}</Text>
        </View>
      );
      
}
 

export default Header;