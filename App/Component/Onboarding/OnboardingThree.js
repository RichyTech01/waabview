import { View, Text, SafeAreaView, Platform } from "react-native";


const OnboardingThree = () => {
    return ( 
        <SafeAreaView className=" bg-[white] ">
        <View>
          <View className={`bg-[#A6F9B7] rounded-[36px] w-[200px] h-[200px] transform rotate-45 mx-auto justify-center ${Platform.OS === 'android' ? "mt-[160]" :"mt-[145]"} `}>
          </View>
          <View className={`mx-[20px] items-center h-[78px] justify-between  ${Platform.OS == 'android' ? "mt-[187]" : 'mt-[172]'}`}>
            <Text className="text-[25px] font-[500] leading-[30.26px] ">Fully Customizable</Text>
            <Text className="text-[14px] text-[#000000CC] font-[500] leading-[21px] text-center">Waabot shop front helps brands and businesses setup an online platform to help sell stuffs</Text>
          </View>
        </View>
      </SafeAreaView>
     );
}
 
export default OnboardingThree;