import { View, SafeAreaView, Platform, TouchableOpacity, KeyboardAvoidingView, ScrollView, Keyboard } from "react-native";
import Input from "../../Common/TextInput";
import Button from "../../Common/button";
import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";


const CreateAccountScreen = ({navigation}) => {
    
    return ( 
        <SafeAreaView className="flex-1 bg-[#F7F7F7]  ">
            <KeyboardAvoidingView  behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1" > 
            <View className="flex-1">
            <ScrollView className="">
            <View className={`flex-1 ${Platform.OS==='android' ? 'mt-[18px]':'mt-[12px]'}`} onPress={Keyboard.dismiss}>
                <SmallText className="mx-auto "> Logo</SmallText>
          
                <View className="w-[390px] mx-auto items-center mt-[38px] h-[49px] justify-between ">
                    <CustomText className="text-[25px] font-[500] leading-[30.26px] ">Create an account</CustomText>
                    <SmallText className="text-[#000000CC] text-[12px] leading-[14.52px] ">Get started with our shopfront by creating your account</SmallText>
                </View>

                <View className="mt-[20px]">
                     <View className="mt-[19]">
                        <Input
                          placeholder="Enter your full name" 
                          label="Full name" 
                        />
                    </View>

                    <View className="mt-[19]">
                        <Input
                          placeholder="Enter your email"
                          label="Email"
                        />
                    </View>

                    <View className="mt-[19]">
                        <Input
                          placeholder="Enter your password"
                          label="Password"
                        />
                    </View>

                    <View>
                        <SmallText className="mx-[18px] text-[10px] leading-[12.1px] mt-[14px]">
                           By creating an account I accept waabot <SmallText onPress={() => navigation.navigate('TermsAndCondition')} className="underline">terms and conditions</SmallText> 
                        </SmallText>
                    
                        <Button name={'Create Account'} onPress={() => navigation.navigate('MainStackNav')}/>

                        <View className="mt-[25] mx-auto ">
                            <SmallText className="text-[14px] leading-[16.94px] ">Already have an account? <SmallText onPress={() =>navigation.navigate('LogIn') } className="text-[#3BB855] underline"> Sign in</SmallText></SmallText>
                        </View>
                    </View>
                </View>
            </View>
            </ScrollView>
            </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
     );
}
 
export default CreateAccountScreen;