import { View,Text, SafeAreaView, Platform, TouchableOpacity }  from "react-native";
import Input from "../../Common/TextInput";
import Button from "../../Common/button";

const LogIn = ({navigation}) => {
    return ( 
        <SafeAreaView className="flex-1 bg-[#F7F7F7]">
            <View className={` ${Platform.OS==='android' ? 'mt-[18px]':'mt-[12px]'}`}>
                <Text className="mx-auto font-[]"> Logo</Text>

                <View className="w-[390px] mx-auto items-center mt-[38px] h-[49px] justify-between ">
                    <Text className="text-[25px] font-[500] leading-[30.26px] "> Welcome back!</Text>
                    <Text className="text-[#000000CC] text-[12px] leading-[14.52px]">Login to your shopfront account ahd continue selling</Text>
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

                    <Text className="mx-[18px] text-[10px] leading-[12.1px]  mt-[12px]">
                       Forgot password? <Text className="underline">Reset password </Text>                  
                     </Text>
                   
                    <Button name={'Sign In'}/>

                    <View className="mt-[25] mx-auto ">
                        <Text className="text-[14px] leading-[16.94px] ">Don&apos;t have an account?<Text onPress={() =>navigation.navigate('CreateAccount') } className="text-[#3BB855] underline"> Create account</Text></Text>
                    </View>
                </View>
            </View>

        </SafeAreaView>
     );
}
 
export default LogIn;