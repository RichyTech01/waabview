import { View, Text, Image, SafeAreaView, ImageBackground, TouchableOpacity,  } from "react-native";


import Button from "../../../Common/button";

const Img = require('../../../Assets/Rectangle 108.png')
const backArrow = require('../../../Assets/backArrow.png')

const StoreProductDetails = ({navigation}) => {
    return ( 
            <View className="flex-1 bg-white">
                <ImageBackground className="h-[405px]" source={Img}>
                    <SafeAreaView className="flex-1">
                        <View className="bg-[#F1F1F1] rounded-full h-[30] w-[30] mx-[20px]  justify-center items-center ">
                            <Image source={backArrow } tintColor='#000000' />
                        </View>
                        <View className="flex-1 items-end justify-end">
                            <View className="bg-[#00000080] px-[7] py-[5] rounded-[20px] mb-[20] mr-[20px]">
                                <Text className="text-[10px] lelading-[12.1px] text-white ">Physical Product</Text>
                            </View>
                       </View>
                    </SafeAreaView>
                  
                </ImageBackground>

                <View className="bg-white mx-[20px] ">
                    <View className="flex-">
                    <View className="mt-[16] flex-row space-x-2">
                        <View className="bg-[#3BB855] h-[87.38px] w-[100] rounded-[7px]"/>
                        <View className="bg-[#3BB855] h-[87.38px] w-[100] rounded-[7px]"/>
                        <View className="bg-[#3BB855] h-[87.38px] w-[100] rounded-[7px]"/>
                    </View>
                    <View className="mt-[17px]">
                      <Text className="text-[#000000CC] text-[16px] leading-[19.36px] ">Halfords comfy sofa</Text>
                    </View>

                    <View>
                        <View className="flex-row justify-between mt-[10px]">
                            <Text className="text-[18px] font-[500] leading-[21.78px] ">₦230,000.00</Text>
                            <Text className="text-[#00000099] text-[16px] leading-[19.36px] ">5 left in stock</Text>
                        </View>

                        <View className="mt-[20px]">
                            <Text className="text-[#000000CC] text-[14px] leading-[21] " >Wrap yourself in luxurious comfort with our irresistibly soft Halfords Comfy Sofa. Crafted from the finest materials, this sofa is designed to provide a cozy haven in your home. Whether you're lounging on the couch or enjoying a peaceful night's sleep, our Halfords Comfy Sofa promises to deliver unparalleled softness and warmth. Treat yourself to the ultimate relaxation experience with our sumptuously soft Halfords Comfy Sofa</Text>
                        </View>

                        <View className="flex-row items-center justify-between mt-[60] ">
                            <TouchableOpacity className="bg-[#3BB855] rounded-[10px] h-[50px] justify-center items-center w-[65%]" onPress={() => navigation.navigate('EditProductD')}>
                                <Text className="text-[14px] font-[500] leading-[16.94px] text-white">Edit product details</Text>
                            </TouchableOpacity>

                            <TouchableOpacity className="border border-[#FF0000] rounded-[10px] h-[50px] justify-center items-center w-[32.5%]">
                                <Text className="text-[14px] font-[500] leading-[16.94px] text-[#FF0000]">Remove</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                 </View>
              </View>
            </View>
     );
}
 
export default StoreProductDetails;