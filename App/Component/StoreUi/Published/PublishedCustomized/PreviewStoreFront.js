import { View,  Pressable, Image, Text, TouchableOpacity} from "react-native";
import { useState } from "react";
import CustomText from "../../../../Common/CustomText";
import SmallText from "../../../../Common/SmallText";
import * as ImagePicker from 'expo-image-picker'
import ColorPicker, {Panel1, Preview} from "reanimated-color-picker";


const Logo = require('../../../../Assets/Icons/customizeWaabot.png') 

const PreviewStoreFront = () => {

    const [backgroundColor, setBackgroundColor] = useState('#EB5F5F');
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [images, setImages] = useState([null, null, null, null]);
  
    const colors = ['#E8EB5F', '#5F8EEB', '#EB5F5F', '#81DE94', '#DFDFDF'];

      const pickImage = async (index) => {
        let result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 1,
        });
    

        if (!result.canceled) {
          const newImages = [...images];
          newImages[index] = result.assets[0].uri;
          setImages(newImages);
        }
      };

      const handleShowCustomColorModal = () => {
         setIsModalVisible(!isModalVisible)
      }

    return (
        <View className="mt-4">
           <View className="flex-row items-center justify-between">
                <View className="bg-[#EFEFEF] w-[130px] h-[31px] rounded-[5px] justify-center items-center ">
                    <CustomText className="text-[12px] leading-[14.52px] ">Preview Storefront</CustomText>
                </View>

                <View className="flex-row  items-center ">
                       <TouchableOpacity onPress={handleShowCustomColorModal} className="bg-white border border-[#B7B7B7] w-[20] h-[20] rounded-full justify-center items-center mr-2 ">
                            <Text>+</Text>
                       </TouchableOpacity>

                       <View className="flex-row space-x-1"> 
                        {colors.map(color => (
                          <View key={color} style={{borderWidth: backgroundColor === color? 2:0, borderColor: backgroundColor === color ? color : null }} className="rounded-full ">
                              <View className="border-[2px] rounded-full border-white  ">
                                  <TouchableOpacity
                                      className={`w-[20] h-[20] rounded-full `}
                                      style={{backgroundColor:color,}}
                                      onPress={() => setBackgroundColor(color)}
                                  />
                              </View>
                        </View>
                        ))}
                    </View>
                    </View>
               </View>

               {isModalVisible && (
                <View className="justify-center items-end mt-4 rounded-[15px] ">
                   <ColorPicker style={{ width: '100%',}} value={backgroundColor} onChange={(color) => setBackgroundColor(color.hex)} >
                      {/* <Preview/> */}
                     <Panel1/>
                 </ColorPicker>
               </View>

               )}
             

            <View className="h-[440px] rounded-[15px] mt-[25] " style={{backgroundColor:backgroundColor}}>
                <Image source={Logo} className="mt-[50] absolute" />
                <View className="mx-auto items-center top-[30]">
                    <Text className="text-[18px] text-white leading-[21.78px] font-SemiBold" >Levi Interior</Text>
                    <SmallText className="text-12px leading-[14.52px] text-white top-[9]">Welcome message goes here</SmallText>
                </View>

                <View className="mx-[40]">
                <View className="flex-wrap flex-row justify-between w-[100%] mt-[60] ">
                {images.map((image, index) => (
                    <TouchableOpacity key={index} className="bg-white h-[140] w-[45%] justify-center items-center rounded-[11px] mb-[25]" onPress={() => pickImage(index)}>
                       {image ? (
                          <Image source={{ uri: image }} className="w-[100%] h-[100%]"/>
                    ) : (
                          <Image source={require('../../../../Assets/Icons/ImagePlaceholder.png')} tintColor={backgroundColor}/>
                        )}
                    </TouchableOpacity>
                    ))}
                </View>
             </View>
                </View>
            </View>
     );
}
 
export default PreviewStoreFront;

