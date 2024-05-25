import { View,  SafeAreaView, ScrollView, Platform, StatusBar, Image, Pressable } from "react-native";

const backArrow = require('../../Assets/Icons/backArrow.png')
import SmallText from "../../Common/SmallText";
import CustomText from "../../Common/CustomText";

const TermsAndCondition = ({navigation}) => {
    
    return ( 
        <SafeAreaView className="bg-white flex-1 " >
              <StatusBar backgroundColor={"white"}/>
            <View className="mx-[20px] mt-[12px]">
                <View className={`flex-row justify-between items-center py-[5] ${Platform.OS ==='android'? 'w-[195px]': "w-[216px] "} `}>
                    <Pressable className="h-[30px] w-[30px] bg-[#F1F1F1] rounded-full justify-center items-center" onPress={() => navigation.navigate('CreateAccount')}>
                        <Image source={backArrow}/>
                    </Pressable>
                    <CustomText className={`font-[500] text-[18px] leading-[21.78px]`}>Terms & Conditions</CustomText>
                </View>


                <ScrollView showsVerticalScrollIndicator={false}>
                    <View className={` ${Platform.OS === 'ios' ? 'mb-[50]' : 'mb-[70]'}`}>
                  <View className=" mt-[20px]">
                    <SmallText className="text-[#00000080] text-[10px] leading-[16px]">Last updated: 4 may 2024</SmallText>
                    <SmallText className="mt-[12px] text-[12px] leading-[18px] text-[#000000E5] ">Welcome to Waabot Shop Front! These terms and conditions outline the rules and regulations for the use of our mobile application.
                        By accessing this mobile app, we assume you accept these terms and conditions. Do not continue to use Waabot Shop Front if you do not agree to take all of the terms and conditions stated on this page.</SmallText>
                </View>

            <View className={` mt-[20px] justify-between ${Platform.OS === 'android' ? 'h-[110px]': 'h-[140px] '}`}>
                    <CustomText className="text-[#000000] text-[14px] font-[500] leading-[21px]">1. Acceptance of Terms</CustomText>
                    <SmallText className="mt-[12px] text-[12px] leading-[18px]  text-[#000000CC]">Welcome to Waabot Shop Front! These terms and conditions outline the rules and regulations for the use of our mobile application.
                        By accessing this mobile app, we assume you accept these terms and conditions. Do not continue to use Waabot Shop Front if you do not agree to take all of the terms and conditions stated on this page.</SmallText>
                </View>

                <View className={`flex-col justify-between ${Platform.OS === 'android' ? 'mt-[20px] h-[40px]':'mt-[23px]'} h-[230px]`}>
                    <View>
                      <CustomText className="text-[#000000] text-[14px] leading-[21px] font-[500]">2.  Use License</CustomText>
                      <SmallText className="mt-[12px] text-[12px] leading-[18px] text-[#000000CC]">Permission is granted to download one copy of the App for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not</SmallText>
                    </View>

                    <View className={`flex-col ${Platform.OS === 'android' ? 'leading-[]':''} `}>
                    <View className="flex-row items-center ">
                        <SmallText className="mr-[5] mt-[9]">{'\u2022'}</SmallText>
                        <SmallText className="mt-[12px] text-[12px] leading-[18px]  text-[#000000CC]">Modify or copy the materials;</SmallText>
                    </View>
                    <View className="flex-row ">
                        <SmallText className="mr-[5] mt-[9]">{'\u2022'}</SmallText>
                        <SmallText className="mt-[12px] text-[12px] leading-[18px]  text-[#000000CC]">Use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</SmallText>
                    </View>
                    <View className="flex-row ">
                        <SmallText className="mr-[5] mt-[9]">{'\u2022'}</SmallText>
                        <SmallText className="mt-[12px] text-[12px] leading-[18px]  text-[#000000CC]">Attempt to decompile or reverse engineer any software contained in the App</SmallText>
                    </View>
                    </View>
                </View>

                <View className=" mt-[20px] h-[124px] justify-between">
                    <CustomText className="text-[#000000] text-[14px] leading-[21px] font-[500]">3. User Account</CustomText>
                    <SmallText className="mt-[12px] text-[12px] leading-[18px]  text-[#000000CC]">You are required to create an account to access all features of the App. You are responsible for maintaining the confidentiality of your account and password and for restricting access to your account. You agree to accept responsibility for all activities that occur under your account.</SmallText>
                </View>

                <View className=" mt-[20px] h-[124px] justify-between">
                    <CustomText className="text-[#000000] text-[14px] leading-[21px] font-[500]">4. User-Generated Content</CustomText>
                    <SmallText className="mt-[12px] text-[12px] leading-[18px]  text-[#000000CC]">Users may be able to upload, post, or otherwise submit content to the App ("User Content"). By submitting User Content, you grant Waabot a worldwide, non-exclusive, royalty-free, sublicensable, and transferable license to use, reproduce, distribute, prepare derivative works of, display, and perform the User Content</SmallText>
                </View>
                </View>
            </ScrollView>
                
        </View>

        
        </SafeAreaView>
     );
}
 
export default TermsAndCondition;