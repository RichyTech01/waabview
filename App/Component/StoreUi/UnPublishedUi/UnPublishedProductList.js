import { View, Text, SafeAreaView, ScrollView, Pressable, ImageBackground, Image,   } from "react-native";
import { useNavigation } from "@react-navigation/native";

const ProductImage = require('../../../Assets/Rectangle 107.png')
const Img = require('../../../Assets/Group 4.png')


const UnPublishedProductList = () => {

    const navigation = useNavigation();
    
    return ( 
        <SafeAreaView className="h-screen">
                <ScrollView className="mt-[10]">
                    <View className="flex-row mt-[px] mx-[20px] flex-wrap justify-between  " >
                    <Pressable className="w-[47%] h-[209px] rounded-[10px]  mb-[60]" onPress={() => navigation.navigate('StoreProductD')}>
                        <ImageBackground className="h-full items-end overflow-hidden rounded-[10px]" source={ProductImage}>
                            <View className="bg-[#00000080] rounded-[20px] w-[38] h-[22px] mr-[10] mt-[10] items-center justify-evenly flex-row ">
                                <Text className="text-white text-[10px] leading-[12.1px] ">4</Text> 
                                <Image source={Img} />
                            </View>
    
                            <View className="bg-[#00000080] rounded-[20px] px-[7px] py-[5px] justify-center items-center mt-[140] mr-[10]">
                                <Text className="text-[10px] leading-[12.1px] text-white ">Physical Products</Text>
                            </View>
                        </ImageBackground>
                         
                        <View className="mt-[10px] ">
                            <Text className="leading-[16.94px] text-[14px] ">Halfords comfy sofa</Text>
                            <Text className="text-[#00000099] text-[12px] leading-[14.52px] ">5 in stock</Text>
                        </View>
                    </Pressable>

                    <View className="w-[47%] h-[209px] rounded-[10px]  mb-[60]">
                        <ImageBackground className="h-full items-end overflow-hidden rounded-[10px]" source={ProductImage}>
                            <View className="bg-[#00000080] rounded-[20px] w-[38] h-[22px] mr-[10] mt-[10] items-center justify-evenly flex-row ">
                                <Text className="text-white text-[10px] leading-[12.1px] ">4</Text> 
                                <Image source={Img} />
                            </View>
    
                            <View className="bg-[#00000080] rounded-[20px] px-[7px] py-[5px] justify-center items-center mt-[140] mr-[10]">
                                <Text className="text-[10px] leading-[12.1px] text-white ">Physical Products</Text>
                            </View>
                        </ImageBackground>
                         
                        <View className="mt-[10px] ">
                            <Text className="leading-[16.94px] text-[14px] ">Halfords comfy sofa</Text>
                            <Text className="text-[#00000099] text-[12px] leading-[14.52px] ">5 in stock</Text>
                        </View>
                    </View>

                    <View className="w-[47%] h-[209px] rounded-[10px]  mb-[60]">
                        <ImageBackground className="h-full items-end overflow-hidden rounded-[10px]" source={ProductImage}>
                            <View className="bg-[#00000080] rounded-[20px] w-[38] h-[22px] mr-[10] mt-[10] items-center justify-evenly flex-row ">
                                <Text className="text-white text-[10px] leading-[12.1px] ">4</Text> 
                                <Image source={Img} />
                            </View>
    
                            <View className="bg-[#00000080] rounded-[20px] px-[7px] py-[5px] justify-center items-center mt-[140] mr-[10]">
                                <Text className="text-[10px] leading-[12.1px] text-white ">Physical Products</Text>
                            </View>
                        </ImageBackground>
                         
                        <View className="mt-[10px] ">
                            <Text className="leading-[16.94px] text-[14px] ">Halfords comfy sofa</Text>
                            <Text className="text-[#00000099] text-[12px] leading-[14.52px] ">5 in stock</Text>
                        </View>
                    </View>

                    <View className="w-[47%] h-[209px] rounded-[10px]  mb-[60]">
                <ImageBackground className="h-full items-end overflow-hidden rounded-[10px]" source={ProductImage}>
                    <View className="bg-[#00000080] rounded-[20px] w-[38] h-[22px] mr-[10] mt-[10] items-center justify-evenly flex-row ">
                        <Text className="text-white text-[10px] leading-[12.1px] ">4</Text> 
                        <Image source={Img} />
                    </View>

                    <View className="bg-[#00000080] rounded-[20px] px-[7px] py-[5px] justify-center items-center mt-[140] mr-[10]">
                        <Text className="text-[10px] leading-[12.1px] text-white ">Physical Products</Text>
                    </View>
                </ImageBackground>
                 
                <View className="mt-[10px] ">
                    <Text className="leading-[16.94px] text-[14px] ">Halfords comfy sofa</Text>
                    <Text className="text-[#00000099] text-[12px] leading-[14.52px] ">5 in stock</Text>
                </View>
            </View>

            <View className="w-[47%] h-[209px] rounded-[10px]  mb-[60]">
                <ImageBackground className="h-full items-end overflow-hidden rounded-[10px]" source={ProductImage}>
                    <View className="bg-[#00000080] rounded-[20px] w-[38] h-[22px] mr-[10] mt-[10] items-center justify-evenly flex-row ">
                        <Text className="text-white text-[10px] leading-[12.1px] ">4</Text> 
                        <Image source={Img} />
                    </View>

                    <View className="bg-[#00000080] rounded-[20px] px-[7px] py-[5px] justify-center items-center mt-[140] mr-[10]">
                        <Text className="text-[10px] leading-[12.1px] text-white ">Physical Products</Text>
                    </View>
                </ImageBackground>
                 
                <View className="mt-[10px] ">
                    <Text className="leading-[16.94px] text-[14px] ">Halfords comfy sofa</Text>
                    <Text className="text-[#00000099] text-[12px] leading-[14.52px] ">5 in stock</Text>
                </View>
            </View>
            <View className="w-[47%] h-[209px] rounded-[10px]  mb-[60]">
                <ImageBackground className="h-full items-end overflow-hidden rounded-[10px]" source={ProductImage}>
                    <View className="bg-[#00000080] rounded-[20px] w-[38] h-[22px] mr-[10] mt-[10] items-center justify-evenly flex-row ">
                        <Text className="text-white text-[10px] leading-[12.1px] ">4</Text> 
                        <Image source={Img} />
                    </View>

                    <View className="bg-[#00000080] rounded-[20px] px-[7px] py-[5px] justify-center items-center mt-[140] mr-[10]">
                        <Text className="text-[10px] leading-[12.1px] text-white ">Physical Products</Text>
                    </View>
                </ImageBackground>
                 
                <View className="mt-[10px] ">
                    <Text className="leading-[16.94px] text-[14px] ">Halfords comfy sofa</Text>
                    <Text className="text-[#00000099] text-[12px] leading-[14.52px] ">5 in stock</Text>
                </View>
            </View>

          </View>
       </ScrollView> 
        </SafeAreaView>
     );
}
 
export default UnPublishedProductList;