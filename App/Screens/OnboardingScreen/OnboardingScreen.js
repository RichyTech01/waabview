import React from "react";
import { View, Text, TouchableOpacity, Platform } from "react-native";
import Swiper from "react-native-swiper";
import OnboardingOne from "../../Component/Onboarding/OnboardingOne";
import OnboardingTwo from "../../Component/Onboarding/OnboardingTwo";
import OnboardingThree from "../../Component/Onboarding/OnboardingThree";
import Button from "../../Common/button";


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

    <View style={styles.pagination} className="">
        <View className="bg-[#EDEDED] dark:bg-[#FFFFFF4D] " style={[styles.circle, currentPage === 0 && styles.active]} />
        <View className="bg-[#EDEDED] dark:bg-[#FFFFFF4D] " style={[styles.circle, currentPage === 1 && styles.active]} />
        <View className="bg-[#EDEDED] dark:bg-[#FFFFFF4D]" style={[styles.circle, currentPage === 2 && styles.active]} />
    </View>
    <View className={`  ${Platform.OS === "android" ? 'mb-[65]': 'mb-[80]'}`}>
        <View className={` ${Platform.OS === "android" ? '': ']'}`}>
           <Button name={'Create account '} onPress={handleGetStarted}/>
        </View>
        <TouchableOpacity onPress={() =>navigation.navigate('LogIn')} className="h-[50px] border rounded-[10px] mx-[20px] justify-center items-center border-[#3BB855] mt-[12px]">
            <Text className="text-[#3BB855] text-[14px] font-[500] leading-[16.94px] ">Sign In</Text>
        </TouchableOpacity>
    </View>
    </View>
);
};


const styles = {
pagination: {
 flexDirection: 'row',
 alignItems: 'center',
 justifyContent: 'center',
 marginBottom: Platform.OS === "android"? -16 : -14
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