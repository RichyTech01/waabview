import React from 'react';
import { View, TouchableOpacity, TextInput, Text, KeyboardAvoidingView, Platform } from 'react-native';
import ImgPicker from '../../Assets/Svg/ChatPickImg.svg';
import * as ImagePicker from 'expo-image-picker';


const InputToolbar = ({ text, setText, onSend, handleTextChange }) => {
    const pickImage = async () => {
      let permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
  
      if (permissionResult.granted === false) {
        alert("Permission to access camera roll is required!");
        return;
      }
  
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        aspect: [4, 3],
        quality: 1,
        allowsMultipleSelection: true,
      });
  
      if (!result.canceled) {
        result.assets.forEach((asset) => {
          onSend([
            {
              _id: Math.random().toString(),
              user: { _id: 1, name: 'User' },
              createdAt: new Date(),
              image: asset.uri,
            },
          ]);
        });
      }
    };
  
    const handleSendPress = () => {
      if (text.trim()) {
        onSend([
          {
            _id: Math.random().toString(),
            text: text.trim(),
            createdAt: new Date(),
            user: { _id: 1, name: 'User' },
          },
        ]);
        setText('');
      }
    };
  
    return (
      <KeyboardAvoidingView behavior={'padding'} >
        <View className="bg-white justify-center-">
        <View className="flex-row items-center justify-between mx-[20] space-x-[2%] h-[69]">
          <View className="w-[12%]">
            <TouchableOpacity onPress={pickImage} className="bg-[#F0EFF4] rounded-full justify-center items-center border-[#DDDCE6] border w-[40] h-[40]">
              <ImgPicker />
            </TouchableOpacity>
          </View>
          <View className="w-[72%]">
            <TextInput
              placeholder='Type / for shortcuts'
              placeholderTextColor={"#00000099"}
              className="bg-[#F0EFF4] rounded-[20px] h-[40] border border-[#DDDCE6] w-full pl-3 text-[12px] leading-[14.52px]"
              value={text} onChangeText={(newText) => handleTextChange(newText)}
            />
          </View>
          <View className="w-[12%] items-end">
            <TouchableOpacity className="bg-[#F0EFF4] rounded-full justify-center items-center border-[#DDDCE6] border w-[40] h-[40]" onPress={handleSendPress}>
              <Text>send</Text>
            </TouchableOpacity>
          </View>
        </View>
        </View>
     </KeyboardAvoidingView>
    );
  };
  
  export default InputToolbar;

  