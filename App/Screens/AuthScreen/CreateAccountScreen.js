import { View, SafeAreaView, Platform, KeyboardAvoidingView, ScrollView, Keyboard, ActivityIndicator, Alert } from "react-native";
import { useState } from "react";
import Input from "../../Common/TextInput";
import Button from "../../Common/button";
import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import PasswordInput from "../../Common/PasswordInput";
import ApiRegister from "../../Api/Auths/ApiRegister";
import WaabotError from "../../Errors/WaabotError";


const CreateAccountScreen = ({navigation}) => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);


    const handleRegister = async () => {
      setIsRegistering(true);
    
      try {
        const [firstname, ...lastnameParts] = fullName.split(' ');
        const lastname = lastnameParts.join(' ');

        if (!lastname) {
          throw new WaabotError('Full name must include a last name');
        }
    
        const response = await ApiRegister({ email, firstname, lastname, password });
        console.log('User registered successfully:', response);
        Alert.alert('User registered successfully')
        {response && navigation.navigate('LogIn')}
        
      } catch (error) {
        console.error('Error registering user:', error.message);
        Alert.alert(error.message);
        throw new WaabotError(error.message);
      } finally {
        setIsRegistering(false);
      }
    };

      
      return ( 
          <SafeAreaView className="flex-1 bg-[#F7F7F7]  ">
              <KeyboardAvoidingView behavior={"padding"} enabled className="flex-1"> 
              <View className="flex-1">
              <ScrollView className="">
              <View className={`flex-1 ${Platform.OS==='android' ? 'mt-[18px]':'mt-[12px]'}`} onPress={Keyboard.dismiss}>
                  <SmallText className="mx-auto ">Logo</SmallText>
            
                <View className="w-[390px] mx-auto items-center mt-[38px] h-[49px] justify-between ">
                    <CustomText className="text-[25px] font-[500] leading-[30.26px] ">Create an account</CustomText>
                    <SmallText className="text-[#000000CC] text-[12px] leading-[14.52px] ">Get started with our shopfront by creating your account</SmallText>
                </View>

                <View className="mt-[20px]">
                     <View className="mt-[19]">
                        <Input
                          placeholder="Enter your full name" 
                          label="Full name" 
                          value={fullName}
                          onChangeText={setFullName}
                        //   error={errors.fullname}
                        />
                    </View>

                    <View className="mt-[19]">
                        <Input
                          placeholder="Enter your email"
                          label="Email"
                          value={email}
                          onChangeText={setEmail}
                        //   error={errors.email}
                        />
                    </View>

                    <View className="mt-[19] ">
                        <PasswordInput
                           placeholderTextColor={"#0000004D"}
                           placeholder={"Enter your password"}
                           autoCorrect={false}
                           label={"Enter your password"}
                           value={password}
                           onChangeText={setPassword}
                        />                        
                    </View>


                    <View>
                        <SmallText className="mx-[18px] text-[10px] leading-[12.1px] mt-[14px]">
                           By creating an account I accept waabot <SmallText onPress={() => navigation.navigate('TermsAndCondition')} className="underline">terms and conditions</SmallText> 
                        </SmallText>
                    {error && <SmallText className="text-red-400">{error}</SmallText>}
                        <Button disabled={!email || !fullName || !password} name={isRegistering?  <ActivityIndicator size="small" color="white" />  : 'Create Account '} onPress={handleRegister}/>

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





//   const validate = () => {
//     const errors = {};
//     if (!fullname) errors.fullname = "Full name is required";
//     if (!email) errors.email = "Email is required";
//     else if (!/\S+@\S+\.\S+/.test(email)) errors.email = "Email address is invalid";
//     if (!password) errors.password = "Password is required";
//     else if (password.length < 6) errors.password = "Password must be at least 6 characters";

//     setErrors(errors);
//   };
//   useEffect(() => {
//     validate();
//   }, [fullname, email, password]);