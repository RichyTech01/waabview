import { View, Image, SafeAreaView, ImageBackground, TouchableOpacity, ScrollView, Platform } from "react-native";
import { CommonActions } from "@react-navigation/native";


import CustomText from "../../../Common/CustomText";
import SmallText from "../../../Common/SmallText";
const Img = require('../../../Assets/Icons/Rectangle 108.png')
const backArrow = require('../../../Assets/Icons/backArrow.png')

const StoreProductDetails = ({navigation}) => {
    return ( 
            <View className="flex-1 bg-white">
                <ScrollView>
                    <View className="mb-[10]">
                <ImageBackground className="h-[405px] flex-1" source={Img}>
                    <View className="flex-1">
                        <SafeAreaView className="flex-1">
                        <TouchableOpacity className={`bg-[#F1F1F1] rounded-full h-[30] w-[30] mx-[20px] absolute justify-center items-center ${Platform.OS === 'ios' ? 'top-[50] ' : 'mt-[13]'}`} onPress={()=> navigation.dispatch(CommonActions.goBack())}>
                            <Image source={backArrow } className="" tintColor='#000000' />
                        </TouchableOpacity>
                        </SafeAreaView>
                        
                        <View className="flex-1 items-end justify-end">
                            <View className="bg-[#00000080] px-[7] py-[5] rounded-[20px] mb-[20] mr-[20px]">
                                <SmallText className="text-[10px] lelading-[12.1px] text-white ">Physical Product</SmallText>
                            </View>
                       </View>
                    </View>
                </ImageBackground>


                <View className="bg-white mx-[20px] ">
                    <View className="flex-">
                    <View className="mt-[16] flex-row space-x-2">
                        <View className="bg-[#3BB855] h-[87.38px] w-[100] rounded-[7px]"/>
                        <View className="bg-[#3BB855] h-[87.38px] w-[100] rounded-[7px]"/>
                        <View className="bg-[#3BB855] h-[87.38px] w-[100] rounded-[7px]"/>
                    </View>
                    <View className="mt-[17px]">
                      <SmallText className="text-[#000000CC] text-[16px] leading-[19.36px] ">Halfords comfy sofa</SmallText>
                    </View>

                    <View>
                        <View className="flex-row justify-between mt-[10px]">
                            <CustomText className="text-[18px] font-[500] leading-[21.78px] ">₦230,000.00</CustomText>
                            <SmallText className="text-[#00000099] text-[16px] leading-[19.36px] ">5 left in stock</SmallText>
                        </View>

                        <View className="mt-[20px]">
                            <SmallText className="text-[#000000CC] text-[14px] leading-[21px] " >Wrap yourself in luxurious comfort with our irresistibly soft Halfords Comfy Sofa. Crafted from the finest materials, this sofa is designed to provide a cozy haven in your home. Whether you're lounging on the couch or enjoying a peaceful night's sleep, our Halfords Comfy Sofa promises to deliver unparalleled softness and warmth. Treat yourself to the ultimate relaxation experience with our sumptuously soft Halfords Comfy Sofa</SmallText>
                        </View>

                        <View className="flex-row items-center justify-between mt-[10%] ">
                            <TouchableOpacity className="bg-[#3BB855] rounded-[10px] h-[50px] justify-center items-center w-[65%]" onPress={() => navigation.navigate('EditProductD')}>
                                <CustomText className="text-[14px] font-[500] leading-[16.94px] text-white">Edit product details</CustomText>
                            </TouchableOpacity>

                            <TouchableOpacity className="border border-[#FF0000] rounded-[10px] h-[50px] justify-center items-center w-[32.5%]">
                                <CustomText className="text-[14px] font-[500] leading-[16.94px] text-[#FF0000]">Remove</CustomText>
                            </TouchableOpacity>
                        </View>
                    </View>
                 </View>
              </View>
              </View>
              </ScrollView>
            </View>

     );
}
 
export default StoreProductDetails;