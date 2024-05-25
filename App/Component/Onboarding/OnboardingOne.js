import { View,  SafeAreaView, Platform, Image, Dimensions } from "react-native";

import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import { windowHeight } from "../../Common/Dimensions";

const shoe = require('../../Assets/Icons/shoeOnboarding.png')
const OnboardingOne = () => {
   
    return ( 
      <SafeAreaView className=" bg-white ">
        <View className=" ">
          <View className={`bg-[#FFBAD5] rounded-full w-[300px] h-[300px] mx-auto justify-center ${windowHeight > 800 ? "mt-[25%] " : "mt-[20%]"}`}>
            <Image source={shoe} className="ml-[-60] mt-[30]"/>
          </View>
          <View className={`mx-[20px] items-center h-[78px] justify-between ${windowHeight > 800 ? "mt-[31%] " : "mt-[20%] "}`}>
            <CustomText className="text-[25px] font-[500] leading-[30.26px] ">Sell More Online</CustomText>
            <SmallText className="text-[14px] text-[#000000CC] font-normal leading-[21px] text-center">Waabot shop front helps brands and businesses setup an online platform to help sell stuffs</SmallText>
          </View>
        </View>
      </SafeAreaView>
  );
};

export default OnboardingOne;