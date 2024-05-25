import { View, SafeAreaView, TextInput,  KeyboardAvoidingView, ScrollView, Image, Keyboard, Platform,  } from "react-native";


import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import ToggleSwitch from "../../Common/Switch";
import Input from "../../Common/TextInput";
import Header from "../../Common/Header";
import Button from "../../Common/button";


const GalleryImg = require('../../Assets/Icons/gallery 1.png')


const CreateNewProductScreen = ({navigation}) => {

   
    return ( 
        <KeyboardAvoidingView className="flex-1" onPointerCancel={Keyboard.dismiss} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <SafeAreaView className="flex-1 bg-white ">
         <ScrollView >
            <View >
            <Header label={'New product'} />
                <View className="h-[97px] w-[430px] flex-row space-x-[10] ml-[20px] overflow-scroll mt-[16]  ">
                    <View className="w-[100px] h-[97px] bg-[#ECECEC] border-[2px] rounded-[7px] border-dashed border-[#929292] justify-center items-center ">
                       <Image source={GalleryImg}/>
                      <SmallText className="text-[10px] text-[#2F2F2F] mt-[3]">Upload Image</SmallText>
                    </View>
                  <ScrollView horizontal className="space-x-[10px] 1">
                     <View className="w-[100px] h-[97px] bg-[#ECECEC] border "></View>
                     <View className="w-[100px] h-[97px] bg-[#beadad] border "></View>
                     <View className="w-[100px] h-[97px] bg-[#ECECEC] border "></View>
                  </ScrollView> 

                </View>

                <View className=" mt-[20px]">
                     <View >
                        <Input label={"Name"} />
                     </View>

                     <View className="mt-[20px]">
                        <Input label={"Price in (NGN)"} />
                     </View>

                     <View className="mt-[20px]  ">
                        <Input label={"In Stock"} />
                     </View>

                     <View className="mx-[20px] mt-[20px] h-[231px] justify-between flex-col ">
                       <CustomText className="text-[12px] font-[500] leading-[14.52px] text-[#1E1E1E] opacity-80   ">Description</CustomText>
                           <TextInput 
                              multiline
                              numberOfLines={4}
                              className="border border-[#DDDCE6] h-[209px] rounded-[7px] text-[#000000CC] text-[14px] leading-[21px] px-3 bg-[#F0EFF4] "
                              textAlignVertical="top"
                           />
                       </View>

                       <View className="flex-row items-center mt-[12px] mx-[20] ">
                          <CustomText className="text-[#000000B2] text-[12px] leading-[14.52px] font-[500]  ">This product contains one or more physical goods</CustomText>
                           <View className="">
                              <ToggleSwitch />
                           </View>
                        </View>

                        <View className="mt-[-10]">
                           <Button name="Add new product" onPress={() => navigation.navigate('AddProductS')}/>
                        </View>
                </View>
                </View>
                </ScrollView>
        </SafeAreaView>
        </KeyboardAvoidingView>
     );
}
 
export default CreateNewProductScreen;
