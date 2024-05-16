import { View, Text, SafeAreaView, Platform } from "react-native";

const OnboardingTwo = () => {
    return ( 
        <SafeAreaView className=" bg-[white] ">
        <View>
          <View className={`bg-[#BAEEFF] rounded-[26px] w-[200px] h-[200px] mx-auto justify-center ${Platform.OS === 'android' ? "mt-[160]" :"mt-[145]"} `}>
          </View>
          <View className={`mx-[20px] items-center h-[78px] justify-between  ${Platform.OS == 'android' ? "mt-[187]" : 'mt-[172]'}`}>
            <Text className="text-[25px] font-[500] leading-[30.26px] ">Quick and Easy setup</Text>
            <Text className="text-[14px] text-[#000000CC] font-[500] leading-[21px] text-center">Waabot shop front helps brands and businesses setup an online platform to help sell stuffs</Text>
          </View>
        </View>
      </SafeAreaView>
     );
}
 
export default OnboardingTwo;