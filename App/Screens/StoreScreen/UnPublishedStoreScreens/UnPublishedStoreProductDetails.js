import { View, Image, SafeAreaView, ImageBackground, TouchableOpacity, ScrollView, Platform } from "react-native";
import { CommonActions } from "@react-navigation/native";
import CustomText from "../../../Common/CustomText";
import DeleteProduct from "./DeleteProduct";
import { useContext } from "react";
import StoreContext from "../../../Context/IdContext";
import SmallText from "../../../Common/SmallText";
const Img = require('../../../Assets/Icons/Rectangle 108.png')
const backArrow = require('../../../Assets/Icons/backArrow.png')

const StoreProductDetails = ({navigation, route}) => {

    const {item} = route.params;
    const {storeId} = useContext(StoreContext)
    
    const HandleDeleteProduct = async () => {
        console.log('storedID ',storeId)
        try {
            const response = await DeleteProduct(item._id, storeId)
            {response && navigation.dispatch(CommonActions.goBack())} 
            console.log('response',response)
        } catch (error) {
            console.log(error)
        }
    }

    return ( 
            <View className="h-screen bg-white">
                <ScrollView>
                    <View className="mb-[10]">
                <ImageBackground className="h-[405px] flex-1" source={Img}>
                    <View className="flex-1">
                        <SafeAreaView className="flex-1">
                        <TouchableOpacity className={`bg-[#F1F1F1] rounded-full h-[30] w-[30] mx-[20px] absolute justify-center items-center ${Platform.OS === 'ios' ? 'top-[50] ' : 'mt-[13]'}`} onPress={()=> navigation.dispatch(CommonActions.goBack())}>
                            <Image source={backArrow } tintColor='#000000' />
                        </TouchableOpacity>
                        </SafeAreaView>
                        
                        <View className="flex-1 items-end justify-end">
                            <View className="bg-[#00000080] px-[7] py-[5] rounded-[20px] mb-[20] mr-[20px]">
                                <SmallText className="text-[10px] lelading-[12.1px] text-white ">{item.isPhysical === true ? 'Physical product':'no physical product'}</SmallText>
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
                      <SmallText className="text-[#000000CC] text-[16px] leading-[19.36px] ">{item.name}</SmallText>
                    </View>

                    <View>
                        <View className="flex-row justify-between mt-[10px]">
                            <CustomText className="text-[18px] font-[500] leading-[21.78px] ">₦{item.price}</CustomText>
                            <SmallText className="text-[#00000099] text-[16px] leading-[19.36px] ">{item.quantity} left in stock</SmallText>
                        </View>

                        <View className="mt-[20px]">
                            <SmallText className="text-[#000000CC] text-[14px] leading-[21px] " >{item.about}</SmallText>
                        </View>

                    </View>
                 </View>
              </View>
              </View>
              </ScrollView>
              <View className="flex-1 ">
              <View className=" mx-[20] flex-row items-center justify-between mt-[10%] ">
                      <TouchableOpacity className="bg-[#3BB855] rounded-[10px] h-[50px] justify-center items-center w-[65%]" onPress={() => navigation.navigate('EditProductD')}>
                             <CustomText className="text-[14px] font-[500] leading-[16.94px] text-white">Edit product details</CustomText>
                     </TouchableOpacity>

                        <TouchableOpacity className="border border-[#FF0000] rounded-[10px] h-[50px] justify-center items-center w-[32.5%]" onPress={HandleDeleteProduct}>
                            <CustomText className="text-[14px] font-[500] leading-[16.94px] text-[#FF0000]">Remove</CustomText>
                        </TouchableOpacity>
                  </View>
                  </View>
            </View>

     );
}
 
export default StoreProductDetails;