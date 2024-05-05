import { View, Text, SafeAreaView, Platform, TouchableOpacity } from "react-native";
import Input from "../../Common/TextInput";


const CreateAccountScreen = ({navigation}) => {
    return ( 
        <SafeAreaView className="flex-1 bg-[#F7F7F7]">
            <View className={` ${Platform.OS==='android' ? 'mt-[18px]':'mt-[12px]'}`}>
                <Text className="mx-auto"> Logo</Text>

                <View className="w-[390px] mx-auto items-center mt-[38px] h-[49px] justify-between ">
                    <Text className="text-[25px] font-[500] leading-[30.26px] ">Create an account</Text>
                    <Text className="text-[#000000CC] text-[12px] leading-[14.52px]">Get started with our shopfront by creating your account</Text>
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

                    <Text className="mx-[18px] text-[10px] leading-[12.1px]  mt-[13px]">
                       By creating an account I accept waabot <Text onPress={() => navigation.navigate('TermsAndCondition')} className="underline">terms and conditions</Text> 
                    </Text>
                   
                    <TouchableOpacity className="h-[50px] bg-[#3BB855] mx-[18px] justify-center items-center rounded-[10px] mt-[38px]" >
                        <Text className="font-[500] text-[14px] leading-[16.94px] text-white">Create account</Text>
                    </TouchableOpacity>

                    <View className="mt-[25] mx-auto ">
                        <Text className="text-[14px] leading-[16.94px] ">Already have an account? <Text onPress={() =>navigation.navigate('LogIn') } className="text-[#3BB855] underline"> Sign in</Text></Text>
                    </View>
                </View>
            </View>

        </SafeAreaView>
     );
}
 
export default CreateAccountScreen;