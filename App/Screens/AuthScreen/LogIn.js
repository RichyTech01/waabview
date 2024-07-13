import { View, SafeAreaView, Platform, Text, Alert, ActivityIndicator }  from "react-native";
import Input from "../../Common/TextInput";
import SmallText from "../../Common/SmallText";
import PasswordInput from "../../Common/PasswordInput";
import CustomText from "../../Common/CustomText";
import { useState } from "react";
import ApiLogIn from "../../Api/Auths/ApiLogIn";
import WaabotError from "../../Errors/WaabotError";
import Button from "../../Common/button";


const LogIn = ({navigation}) => {

    const [email, setEmail] = useState('mrbarnk1@gmail.com');
    const [password, setPassword] = useState('Password123');
    const [error, setError] = useState('');
    const [isLoggingIn, setIsLoggingIn] = useState(false);


    const handleLogin = async () => {
        setIsLoggingIn(true);
        setError('');

        try {
            const response = await ApiLogIn({ email, password });
            // Alert.alert('Logged in Successfully');
            if (response) {
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'MainStackNav' }],
                  }); 
              }
        } catch (error) {
            const errorMessage = new WaabotError(error)
            console.error('Failed to login:', errorMessage.stack);
            // setError('Login failed', errorMessage.stack);
            Alert.alert('your email or password is not correct')
        } finally {
           setIsLoggingIn(false);
        }
    };
    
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
                          value={email}
                          onChangeText={setEmail}
                        />
                    </View>

                    <View className="mt-[19]">
                    <PasswordInput
                           placeholderTextColor={"#0000004D"}
                           placeholder={"Enter your password"}
                           autoCorrect={false}
                           label={"Enter your password"}
                           value={password}
                           onChangeText={setPassword}
                        />      
                    </View>

                    <SmallText className="mx-[18px] text-[10px] leading-[12.1px] mt-[12px] ">
                       Forgot password? <SmallText className="underline">Reset password </SmallText>                  
                     </SmallText>
                   {error && <SmallText className=" text-red-400">{error}</SmallText>}
                    <Button disabled={!email || !password} name={isLoggingIn? <ActivityIndicator color="white" size="small"/>:'Sign In'} onPress={handleLogin} />

                    <View className="mt-[25] mx-auto ">
                        <SmallText className="text-[14px] leading-[16.94px] ">Don&apos;t have an account?<SmallText onPress={() =>navigation.navigate('CreateAccount') } className="text-[#3BB855] underline"> Create account</SmallText></SmallText>
                    </View>
                </View>
            </View>

        </SafeAreaView>
     );
}
 
export default LogIn;