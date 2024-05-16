import { View, Text, SafeAreaView, Platform, Image } from "react-native";


const shoe = require('../../Assets/shoeOnboarding.png')
const OnboardingOne = () => {
   
    return ( 
      <SafeAreaView className=" bg-[white] ">
        <View>
          <View className={`bg-[#FFBAD5] rounded-full w-[300px] h-[300px] mx-auto justify-center ${Platform.OS === 'android' ? "mt-[140]" :"mt-[105]"} `}>
            <Image source={shoe} className="ml-[-60] mt-[30]"/>
          </View>
          <View className={`mx-[20px] items-center h-[78px] justify-between  ${Platform.OS == 'android' ? "mt-[108]" : 'mt-[112]'}`}>
            <Text className="text-[25px] font-[500] leading-[30.26px] ">Sell More Online</Text>
            <Text className="text-[14px] text-[#000000CC] font-[500] leading-[21px] text-center">Waabot shop front helps brands and businesses setup an online platform to help sell stuffs</Text>
          </View>
        </View>
      </SafeAreaView>
  );
};

 
export default OnboardingOne;