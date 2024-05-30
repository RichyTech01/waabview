import * as ImagePicker from 'expo-image-picker'
import { GiftedChat, Send, Bubble, Actions } from 'react-native-gifted-chat';

import ImgPicker from '../../Assets/Svg/ChatPickImg.svg'


export const pickImage = async () => {
    let permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissionResult.granted === false) {
      alert("Permission to access camera roll is required!");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      aspect: [4, 3],
      quality: 1,
      allowsMultipleSelection:true
        });
    

        if (!result.canceled) {
          result.assets.forEach((asset) => {
            console.log("Picked Image URI: ", asset.uri);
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

      const renderActions = (props) => (
        <Actions
          {...props}
          icon={() => 
             <View className="bg-[#F0EFF4] rounded-full justify-center items-center border-[#DDDCE6] border w-[40] h-[40] ml-[20] ">
                <ImgPicker />
            </View>
          }
          onPressActionButton={pickImage}
        />
      );