import { View,  SafeAreaView, ScrollView, Pressable, ImageBackground, Image,   } from "react-native";
import { useNavigation } from "@react-navigation/native";

import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";

const PopularProducts = () => {

    const nodata = false
    const navigation = useNavigation();


    const ProductImage = require('../../Assets/Icons/Rectangle 107.png')
    const Img = require('../../Assets/Icons/Group 4.png')


    return ( 
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="w-full">
            <View className="flex-row mt-[15px] space-x-4  " >
            <Pressable className="w-[187] h-[209px] rounded-[10px]  mb-[60]" onPress={() => navigation.navigate('StoreProductD')}>
                <ImageBackground className="h-full items-end overflow-hidden rounded-[10px]" source={ProductImage}>
                    <View className="bg-[#00000080] rounded-[20px] w-[38] h-[22px] mr-[10] mt-[10] items-center justify-evenly flex-row ">
                        <SmallText className="text-white text-[10px] leading-[12.1px] ">4</SmallText> 
                        <Image source={Img} />
                    </View>

                    <View className="bg-[#00000080] rounded-[20px] px-[7px] py-[5px] justify-center items-center mt-[140] mr-[10]">
                        <SmallText className="text-[10px] leading-[12.1px] text-white ">Physical Products</SmallText>
                    </View>
                </ImageBackground>
                 
                <View className="mt-[10px] ">
                    <SmallText className="leading-[16.94px] text-[14px] ">Halfords comfy sofa</SmallText>
                    <SmallText className="text-[#00000099] text-[12px] leading-[14.52px] ">5 in stock</SmallText>
                </View>
            </Pressable>

            <View className="w-[187]  h-[209px] rounded-[10px]  mb-[60]">
                <ImageBackground className="h-full items-end overflow-hidden rounded-[10px]" source={ProductImage}>
                    <View className="bg-[#00000080] rounded-[20px] w-[38] h-[22px] mr-[10] mt-[10] items-center justify-evenly flex-row ">
                        <SmallText className="text-white text-[10px] leading-[12.1px] ">4</SmallText> 
                        <Image source={Img} />
                    </View>

                    <View className="bg-[#00000080] rounded-[20px] px-[7px] py-[5px] justify-center items-center mt-[140] mr-[10]">
                        <SmallText className="text-[10px] leading-[12.1px] text-white ">Physical Products</SmallText>
                    </View>
                </ImageBackground>
                 
                <View className="mt-[10px] ">
                    <SmallText className="leading-[16.94px] text-[14px] ">Halfords comfy sofa</SmallText>
                    <SmallText className="text-[#00000099] text-[12px] leading-[14.52px] ">5 in stock</SmallText>
                </View>
            </View>

            <View className="w-[187]  h-[209px] rounded-[10px]  mb-[60]">
                <ImageBackground className="h-full items-end overflow-hidden rounded-[10px]" source={ProductImage}>
                    <View className="bg-[#00000080] rounded-[20px] w-[38] h-[22px] mr-[10] mt-[10] items-center justify-evenly flex-row ">
                        <SmallText className="text-white text-[10px] leading-[12.1px] ">4</SmallText> 
                        <Image source={Img} />
                    </View>

                    <View className="bg-[#00000080] rounded-[20px] px-[7px] py-[5px] justify-center items-center mt-[140] mr-[10]">
                        <SmallText className="text-[10px] leading-[12.1px] text-white ">Physical Products</SmallText>
                    </View>
                </ImageBackground>
                 
                <View className="mt-[10px] ">
                    <SmallText className="leading-[16.94px] text-[14px] ">Halfords comfy sofa</SmallText>
                    <SmallText className="text-[#00000099] text-[12px] leading-[14.52px] ">5 in stock</SmallText>
                </View>
            </View>

            <View className="w-[187]  h-[209px] rounded-[10px]  mb-[60]">
                <ImageBackground className="h-full items-end overflow-hidden rounded-[10px]" source={ProductImage}>
                    <View className="bg-[#00000080] rounded-[20px] w-[38] h-[22px] mr-[10] mt-[10] items-center justify-evenly flex-row ">
                        <SmallText className="text-white text-[10px] leading-[12.1px] ">4</SmallText> 
                        <Image source={Img} />
                    </View>

                    <View className="bg-[#00000080] rounded-[20px] px-[7px] py-[5px] justify-center items-center mt-[140] mr-[10]">
                        <SmallText className="text-[10px] leading-[12.1px] text-white ">Physical Products</SmallText>
                    </View>
                </ImageBackground>
                 
                <View className="mt-[10px] ">
                    <SmallText className="leading-[16.94px] text-[14px] ">Halfords comfy sofa</SmallText>
                    <SmallText className="text-[#00000099] text-[12px] leading-[14.52px] ">5 in stock</SmallText>
                </View>
            </View>
          </View>
          
          {nodata && (
             <View className="mx-auto items-center mt-[60] h-[32px] justify-between">
             <CustomText className="font-[500] text-[12px] leading-[14.52px] text-center">No product to display</CustomText>
             <SmallText className="text-[#00000099] text-[10px] font-[400] leading-[12.1px] ">Products hasn&apos;t been added to any shop front</SmallText>
           </View>
          )}
          </View>
           
        </ScrollView>
     );
}
 
export default PopularProducts;