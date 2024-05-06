import { View, Text, SafeAreaView, ScrollView, Platform, StatusBar, Image, Pressable } from "react-native";

const backArrow = require('../../Assets/backArrow.png')

const TermsAndCondition = ({navigation}) => {
    return ( 
        <SafeAreaView className="bg-white flex-1 ">
              <StatusBar backgroundColor={"white"}/>
            <View className="mx-[20px] mt-[12px]">
                <View className={`flex-row justify-between items-center py-[5] ${Platform.OS ==='android'? 'w-[195px]': "w-[216px] "} `}>
                    <Pressable className="h-[30px] w-[30px] bg-[#F1F1F1] rounded-full justify-center items-center" onPress={() => navigation.navigate('CreateAccount')}>
                        <Image source={backArrow}/>
                    </Pressable>
                    <Text className={`font-[500] text-[18px] leading-[21.78px]`}>Terms & Conditions</Text>
                </View>
                <ScrollView>
                  <View className=" mt-[20px]">
                    <Text className="text-[#00000080] text-[10px] leading-[16px]">Last updated: 4 may 2024</Text>
                    <Text className="mt-[12px] text-[12px] leading-[18px] text-[#000000E5] ">Welcome to Waabot Shop Front! These terms and conditions outline the rules and regulations for the use of our mobile application.
                        By accessing this mobile app, we assume you accept these terms and conditions. Do not continue to use Waabot Shop Front if you do not agree to take all of the terms and conditions stated on this page.</Text>
                </View>

            <View className={` mt-[20px] justify-between ${Platform.OS === 'android' ? 'h-[110px]': 'h-[140px] '}`}>
                    <Text className="text-[#000000] text-[14px] leading-[21px]">1. Acceptance of Terms</Text>
                    <Text className="mt-[12px] text-[12px] leading-[18px]  text-[#000000CC]">Welcome to Waabot Shop Front! These terms and conditions outline the rules and regulations for the use of our mobile application.
                        By accessing this mobile app, we assume you accept these terms and conditions. Do not continue to use Waabot Shop Front if you do not agree to take all of the terms and conditions stated on this page.</Text>
                </View>

                <View className={`flex-col justify-between ${Platform.OS === 'android' ? 'mt-[20px] h-[40px]':'mt-[23px]'} h-[230px]`}>
                    <View>
                      <Text className="text-[#000000] text-[14px] leading-[21px]">2.  Use License</Text>
                      <Text className="mt-[12px] text-[12px] leading-[18px]  text-[#000000CC]">Permission is granted to download one copy of the App for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not</Text>
                    </View>

                    <View className={`flex-col ${Platform.OS === 'android' ? 'leading-[]':''} `}>
                    <View className="flex-row items-center ">
                        <Text className="mr-[5] mt-[9]">{'\u2022'}</Text>
                        <Text className="mt-[12px] text-[12px] leading-[18px]  text-[#000000CC]">Modify or copy the materials;</Text>
                    </View>
                    <View className="flex-row ">
                        <Text className="mr-[5] mt-[9]">{'\u2022'}</Text>
                        <Text className="mt-[12px] text-[12px] leading-[18px]  text-[#000000CC]">Use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</Text>
                    </View>
                    <View className="flex-row ">
                        <Text className="mr-[5] mt-[9]">{'\u2022'}</Text>
                        <Text className="mt-[12px] text-[12px] leading-[18px]  text-[#000000CC]">Attempt to decompile or reverse engineer any software contained in the App</Text>
                    </View>
                    </View>
                </View>

                <View className=" mt-[20px] h-[124px] justify-between">
                    <Text className="text-[#000000] text-[14px] leading-[21px]">3. User Account</Text>
                    <Text className="mt-[12px] text-[12px] leading-[18px]  text-[#000000CC]">You are required to create an account to access all features of the App. You are responsible for maintaining the confidentiality of your account and password and for restricting access to your account. You agree to accept responsibility for all activities that occur under your account.</Text>
                </View>

                <View className=" mt-[20px] h-[124px] justify-between">
                    <Text className="text-[#000000] text-[14px] leading-[21px]">4. User-Generated Content</Text>
                    <Text className="mt-[12px] text-[12px] leading-[18px]  text-[#000000CC]">Users may be able to upload, post, or otherwise submit content to the App ("User Content"). By submitting User Content, you grant Waabot a worldwide, non-exclusive, royalty-free, sublicensable, and transferable license to use, reproduce, distribute, prepare derivative works of, display, and perform the User Content</Text>
                </View>
            </ScrollView>
                
        </View>

        
        </SafeAreaView>
     );
}
 
export default TermsAndCondition;