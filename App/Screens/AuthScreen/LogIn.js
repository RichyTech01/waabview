import { View, SafeAreaView, Platform, Text, TouchableOpacity }  from "react-native";
import Input from "../../Common/TextInput";
import Button from "../../Common/button";
import SmallText from "../../Common/SmallText";
import CustomText from "../../Common/CustomText";

const LogIn = ({navigation}) => {
    return ( 
        <SafeAreaView className="flex-1 bg-[#F7F7F7]">
            <View className={` ${Platform.OS==='android' ? 'mt-[18px]':'mt-[12px]'}`}>
                <Text className="mx-auto font-[700]"> Logo</Text>

                <View className="w-[390px] mx-auto items-center mt-[38px] h-[49px] justify-between ">
                    <CustomText className="text-[25px] font-[500] leading-[30.26px] "> Welcome back!</CustomText>
                    <SmallText className="text-[#000000CC] text-[12px] leading-[14.52px]">Login to your shopfront account ahd continue selling</SmallText>
                </View>

                <View className="mt-[20px]">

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

                    <SmallText className="mx-[18px] text-[10px] leading-[12.1px] mt-[12px] ">
                       Forgot password? <SmallText className="underline">Reset password </SmallText>                  
                     </SmallText>
                   
                    <Button name={'Sign In'}/>

                    <View className="mt-[25] mx-auto ">
                        <SmallText className="text-[14px] leading-[16.94px] ">Don&apos;t have an account?<SmallText onPress={() =>navigation.navigate('CreateAccount') } className="text-[#3BB855] underline"> Create account</SmallText></SmallText>
                    </View>
                </View>
            </View>

        </SafeAreaView>
     );
}
 
export default LogIn;