import { View, SafeAreaView, Platform, Image, Pressable, StatusBar, KeyboardAvoidingView, Keyboard, Alert, StyleSheet } from "react-native";
import { useState } from "react";
import { CommonActions } from "@react-navigation/native";
import DropDownPicker from "react-native-dropdown-picker";

import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import Header from "../../Common/Header";
import Button from "../../Common/button";
import Input from "../../Common/TextInput";

import { NewStore } from "../../Api/Stores/NewStoreApi";

const CreateStoreScreen = ({navigation}) => {
    const storeCreatedSuccess = require('../../Assets/Icons/flowericon.png');
    const DownArrow = require('../../Assets/Icons/DownArrow.png');
    
    const [storeSuccesful, setStoreSuccesful] = useState(false);
    
    const [name, setName] = useState("");
    const [currency, setCurrency] = useState("");
    const [storeLink, setStoreLink] = useState("");

    const [open, setOpen] = useState(false);
    const [items, setItems] = useState([
        {label: 'EUR', value: 'EUR'},
        {label: 'NGN', value: 'NGN'},
        {label: 'GBP', value: 'GBP'},
        {label: 'BND', value: 'BND'},
    ]);

    
    const createNewStore = async () => {
        if (!name || !currency || !storeLink) {
            Alert.alert('Error', 'Please fill all fields.');
            return;
        }
    
        try {
            const response = await NewStore({ name, currency, storeLink });
            setStoreSuccesful(true);
            console.log(response);
            
        } catch (error) {
            console.error('Error creating store:', error.response?.data || error.message);
            Alert.alert('Error', 'Failed to create store. Please try again.');
        }
    };

    return ( 
        <SafeAreaView className='flex-1 bg-white'>
            <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <StatusBar backgroundColor={"white"}/>
                <Pressable className="flex-1" onPress={Keyboard.dismiss}>
                    <Header
                        label='New Store'
                        onPress={() => navigation.dispatch(CommonActions.goBack())}
                    />

                    {!storeSuccesful ? ( 
                        <View className="flex-grow">
                            <View className="mt-[20px] mx-[20px]">
                                <SmallText className="text-[#000000CC] text-[12px] leading-[18px]">Enter details for new store below. Details can be edited in the settings tab</SmallText>
                            </View>

                            <View className="mt-[20px]">
                                <Input
                                    label={"Name"}
                                    placeholder="Enter your shop front name ..."
                                    value={name}
                                    onChangeText={setName}
                                />
                            </View>

                            <View className="mt-[20px] mx-[18px] h-[72px] justify-between" style={styles.dropDownContainer}>
                                <SmallText>Currency</SmallText>
                                <DropDownPicker
                                    open={open}
                                    value={currency}
                                    items={items}
                                    setOpen={setOpen}
                                    setValue={setCurrency}
                                    setItems={setItems}
                                    placeholder={'Select currency'}
                                    zIndex={1000}
                                    zIndexInverse={3000}
                                    style={styles.dropDown}
                                    containerStyle={styles.dropDownContainer}
                                    className="border border-[#DDDCE6] bg-[#F0EFF4] text-[]"
                                    listItemContainerStyle={{borderWidth:1, borderColor:'#DDDCE6'}}
                                    placeholderStyle={{color:'#0000004D'}}
                                />
                            </View>

                            <View className="mt-[20px]">
                                <Input
                                    label={"Store link"}
                                    placeholder="shopfront.waabot.com/"
                                    value={storeLink}
                                    onChangeText={setStoreLink}
                                />
                            </View>

                            <View>
                                <Button onPress={createNewStore} name={"Create store"}/>
                            </View>
                        </View>
                    ) : (
                        <View className="flex-1 mx-auto items-center mt-[140px]">
                            <Image source={storeCreatedSuccess}/>
                            <View className="h-[60px] justify-between items-center mt-[25px]">
                                <CustomText className="text-[16px] font-[500] leading-[19.36px]">Store created successfully</CustomText>
                                <SmallText className="text-[12px] leading-[18px] text-center">Your store has been successfully created and is now in the un-published tab</SmallText>
                            </View>
                            <CustomText onPress={() => navigation.dispatch(CommonActions.goBack())} className="text-[#3BB855] text-[12px] font-[500] leading-[14.52px] mt-[40px]">View store</CustomText>
                        </View>
                    )}
                </Pressable>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    dropDownContainer: {
        zIndex: 1000,
        
    },
    dropDown: {
        zIndex: 1000,
       
    },
});

export default CreateStoreScreen;
