import { View, SafeAreaView, Platform } from "react-native";

import { windowHeight } from "../../Common/Dimensions";
import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";

const OnboardingThree = () => {
    return ( 
        <SafeAreaView className=" bg-[white] ">
        <View>
          <View className={`bg-[#A6F9B7] rounded-[36px] w-[200px] h-[200px] transform rotate-45 mx-auto justify-center ${windowHeight > 800 ? "mt-[38%] " : "mt-[30%] "} `}>
          </View>
          <View className={`mx-[20px] items-center h-[78px] justify-between  ${windowHeight > 800 ? "mt-[44%]" : "mt-[33%]"}`}>
            <CustomText className="text-[25px] font-[500] leading-[30.26px] ">Fully Customizable</CustomText>
            <SmallText className="text-[14px] text-[#000000CC] leading-[21px] text-center">Waabot shop front helps brands and businesses setup an online platform to help sell stuffs</SmallText>
          </View>
        </View>
      </SafeAreaView>
     );
}
 
export default OnboardingThree;