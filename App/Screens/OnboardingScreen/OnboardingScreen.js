import React from "react";
import { View, TouchableOpacity, Platform, Dimensions } from "react-native";
import CustomText from "../../Common/CustomText";
// import SmallText from "../../Common/SmallText";
import Swiper from "react-native-swiper";
import OnboardingOne from "../../Component/Onboarding/OnboardingOne";
import OnboardingTwo from "../../Component/Onboarding/OnboardingTwo";
import OnboardingThree from "../../Component/Onboarding/OnboardingThree";
import Button from "../../Common/button";
import { windowHeight, windowWidth } from "../../Common/Dimensions";


const OnboardingScreen = ({navigation}) => {

    const swiperRef = React.useRef(null);
    const [currentPage, setCurrentPage] = React.useState(0); 
  

    const handleGetStarted = () => {
        navigation.navigate('CreateAccount');
      };


    return ( 
        <View className=" flex-1 bg-[#FEFEFE] ">

            <Swiper
                loop={false}
                showsPagination={false} 
                ref={swiperRef}
                onIndexChanged={(index) => setCurrentPage(index)} 
            >
                
                <View>
                    <OnboardingOne/>
                </View>

                <View>
                    <OnboardingTwo/>
                </View>

                <View>
                    <OnboardingThree/>
                </View>
            </Swiper>

        <View className="">
                <View style={styles.pagination} className={`  ${windowHeight > 800 ? "mb-[-2%]":"mb-[-2%] " }`}>
                    <View className="bg-[#E0E0E0]  " style={[styles.circle, currentPage === 0 && styles.active]} />
                    <View className="bg-[#EDEDED] " style={[styles.circle, currentPage === 1 && styles.active]} />
                    <View className="bg-[#EDEDED] " style={[styles.circle, currentPage === 2 && styles.active]} />
                </View>
                <View className={`space-y-3  ${windowHeight > 770 ? 'mb-[15%]': 'mb-[10%]'}`}>
                    <View className={` `}>
                    <Button name={'Create account '} onPress={handleGetStarted}/>
                    </View>
                    <TouchableOpacity onPress={() =>navigation.navigate('LogIn')} className="h-[50px] border rounded-[10px] mx-[20px] justify-center items-center border-[#3BB855] mt-[12px">
                        <CustomText className="text-[#3BB855] text-[14px] font-[500] leading-[16.94px] ">Sign In</CustomText>
                    </TouchableOpacity>
                </View>
                </View>
        </View>
);
};


    const styles = {
         pagination: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
        },

         circle: {
            width: 15,
            height: 4,
            borderRadius: 4,
            marginHorizontal: 4,
            
        },

        active: {
            backgroundColor: '#3BB85580',
            width: 30,
            height:4,
            borderRadius:4
        },

        GetStartedButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'medium',
        alignSelf: 'center',
        },
   };


export default OnboardingScreen;