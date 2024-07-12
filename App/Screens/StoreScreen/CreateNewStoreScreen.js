import { View, SafeAreaView, Platform, Image, TextInput,Pressable, StatusBar, KeyboardAvoidingView, Keyboard, } from "react-native";
import { useState } from "react";
import { CommonActions } from "@react-navigation/native";

import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import Header from "../../Common/Header";
import Button from "../../Common/button";
import Input from "../../Common/TextInput";


const CreateStoreScreen = ({navigation}) => {

    const storeCreatedSuccess = require('../../Assets/Icons/🎉.png')
    const DownArrow = require('../../Assets/Icons/DownArrow.png')
 
    
    const [isFocused, setIsFocused] = useState(false)
    const [storeSuccesful, setStoreSuccesful] = useState(true);
    const [showCurrencies, setShowCurrencies] = useState(false)
    

    const handleShowCurrencies =() => {
        setShowCurrencies(!showCurrencies)
    }


    return ( 
        <SafeAreaView className='flex-1 bg-white ' >
        <KeyboardAvoidingView className="flex-1"  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <StatusBar backgroundColor={"white"}/>
        <Pressable className="  flex-1" onPress={Keyboard.dismiss}>
           <Header
            label='New Store'
            onPress={() => navigation.dispatch(CommonActions.goBack())}
          />

            {storeSuccesful ? (
                <View className="flex-grow">
            <View className=" mt-[20px] text-[] mx-[20px]">
                <SmallText className="text-[#000000CC] text-[12px] leading-[18px]  ">Enter details for new store below. Details can be edited in the settings tab</SmallText>
            </View>

            <View className="mt-[20px]  ">
                <Input
                   label={"name"}
                   placeholder="Enter your shop front name ..."
                 />
            </View>

            <View className="mt-[20px] mx-[18px] h-[72px] justify-between">
                <SmallText>currency</SmallText>
                <View className="flex-row items-center ">
                    <TextInput 
                        className={`flex-1 border bg-[#F0EFF4] h-[50px] pl-3 rounded-[7px]   ${isFocused ? 'border-[#3BB855]':'border-[#DDDCE6]'}  `}
                        placeholder='Select currency'
                        onBlur={() => setIsFocused(false)}
                        onFocus={() => setIsFocused(true)}
                        editable={false}
                        onPressIn={handleShowCurrencies}
                        placeholderTextColor={'#0000004D'}
                    />
                    <Image className="absolute right-0 mr-[10px] " source={DownArrow} />
                </View>
                {showCurrencies ? (
                <View className="bg-white mx-[20px] absolute bottom-0 right-0 ">
                <SmallText>Currency 1</SmallText>
                <SmallText>Currency 2</SmallText>
                <SmallText>Currency 3</SmallText>
                </View>
            ) : null}
            </View>

          

            <View className="mt-[20px]">
                <Input
                 label={"Store link"}
                 placeholder="shopfront.waabot.com/"
                 />
            </View>

            <View>
                <Button onpress={()=> setStoreSuccesful(!storeSuccesful)} name={"Create store"}/>
            </View>
            </View>
    ) : (

        <View className="flex-1 mx-auto items-center mt-[140]">
            <Image source={storeCreatedSuccess}/>
            <View className="h-[60px] justify-between items-center mt-[25]">
              <CustomText className="text-[16px] font-[500] leading-[19.36px] ">Store created successfully </CustomText>
              <SmallText className="text-[12px] leading-[18] text-center ">Your store has been successfully created and is now in the un-published tab  </SmallText>
           </View>
           <CustomText onpress={() => navigation.dispatch(CommonActions.goBack())} className="text-[#3BB855] text-[12px] font-[500] leading-[14.52px] mt-[40]">View store</CustomText>
        </View>
        )}
        </Pressable>

        </KeyboardAvoidingView>
    </SafeAreaView>
     );
}
 
export default CreateStoreScreen;