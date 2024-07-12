import { View, Text, FlatList, Image,TouchableOpacity  } from "react-native";
import { useState } from "react";
import * as ImagePicker from 'expo-image-picker';

import SmallText from "../Common/SmallText";
const GalleryImg = require('../Assets/Icons/gallery 1.png')
import DeleteIcon from "../Assets/Svg/deleteImg.svg"


const PickProductImg = () => {
    const [images, setImages] = useState([]);

  const pickImages = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true, 
      quality: 1,
    });


    if (!result.canceled) {
      const pickedImages = result.assets.map((asset) => ({
        uri: asset.uri,
        id: asset.uri + Date.now().toString(),
      }));
      setImages((prevImages) => [...prevImages, ...pickedImages]);
    }
  };
  

  const deleteImage = (id) => {
    setImages((prevImages) => prevImages.filter(image => image.id !== id));
  };

    return ( 
        <View className="ml-[20] flex-row items-center ">
            <TouchableOpacity
                onPress={pickImages}
                className="w-[100px] h-[97px] bg-[#ECECEC] border-[2px] rounded-[7px] border-dashed border-[#929292] justify-center items-center mr-[10px]"
            >
           <Image source={GalleryImg} />
           <SmallText className="text-[10px] text-[#2F2F2F] mt-[3]">Upload Image</SmallText>
      </TouchableOpacity>

      <FlatList
        data={images}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
            <View className="justify-center items-center">
             <Image source={{ uri: item.uri }} className="w-[100px] h-[97px] rounded-[7px]"/>
             <TouchableOpacity className="absolute " onPress={() => deleteImage(item.id)}>
               <DeleteIcon />
            </TouchableOpacity>
            </View>
        )}
        horizontal
        ItemSeparatorComponent={()=> <View className="w-[10px]"/>}
        showsHorizontalScrollIndicator={false}
      />
    </View>
     );
}
 
export default PickProductImg;