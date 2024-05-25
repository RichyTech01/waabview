import { View,  SafeAreaView, Platform } from "react-native";
import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import { windowHeight } from "../../Common/Dimensions";

const OnboardingTwo = () => {
    return ( 
        <SafeAreaView className=" bg-[white] ">
        <View>
          <View className={`bg-[#BAEEFF] rounded-[26px] w-[200px] h-[200px] mx-auto justify-center ${windowHeight > 800 ? "mt-[38%] " : "mt-[30%] "}`}>
          </View>
          <View className={`mx-[20px] items-center h-[78px] justify-between ${windowHeight > 800 ? "mt-[44%]" : "mt-[33%]"}`}>
            <CustomText className="text-[25px] font-[500] leading-[30.26px] ">Quick and Easy setup</CustomText>
            <SmallText className="text-[14px] text-[#000000CC] leading-[21px] text-center">Waabot shop front helps brands and businesses setup an online platform to help sell stuffs</SmallText>
          </View>
        </View>
      </SafeAreaView>
     );
}
 
export default OnboardingTwo;