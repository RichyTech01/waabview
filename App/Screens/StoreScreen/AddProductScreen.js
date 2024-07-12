import { View, SafeAreaView, TouchableOpacity, Platform, Pressable, ScrollView } from "react-native";
import Checkbox from "expo-checkbox";
import { useState } from "react";

import SmallText from "../../Common/SmallText";
import CustomText from "../../Common/CustomText";
import Button from "../../Common/button";
import Header from "../../Common/Header";
import ProductImg from "../../Assets/Svg/ProductImg.svg"


const AddProductScreen = ({navigation}) => {

    const [isChecked, setIsChecked] = useState('false');

    return ( 
        <SafeAreaView className="flex-1 bg-white " >
            <View>
                <Header label={"Add products to store"} />
            </View>
            <ScrollView>
            <View className="border-b border-b-[#00000026] mx-[20px] mt-[25] py-4">
              <View className="flex-row items-center justify-between  ">
                <View className="w-[74px] h-[74px] rounded-[7px] bg-green-300">
                    {/* <ProductImg className="" /> */}
                </View>

                <Pressable className="w-[76%] flex-row items-center justify-between " onPress={() => setIsChecked(!isChecked)}>
                    <View className="h-[37px] justify-between  ">
                        <SmallText className="text-[14px] leading-[16.94px] ">Halfords comfy sofa</SmallText>
                        <SmallText className="text-[#00000080] text-[14px] leading-[16.94px] ">10 in stock</SmallText>
                    </View>
                    <View className="items-end flex-1 ">
                       <Checkbox 
                         className={`border-0 bg-[#D9D9D9]  rounded-[3px] h-[17px] w-[17px] `}
                         value={isChecked}
                         onValueChange={setIsChecked}
                         color={isChecked? '#3BB855' : undefined}
                       />
                 </View>
                </Pressable>
              </View>
            </View>


            <View>

            </View>
            </ScrollView>

            <View className={` justify-end mb-[5%] `}>
                <View className={` ${Platform.OS === "android" ? '': ']'}`}>
                   <Button name={'Add products to store'} onPress={() => navigation.navigate('PublishedStoreDetailsS', {category:'Products'})}/>
                </View>
                <TouchableOpacity onPress={() => navigation.navigate('CreateNewProductS')}  className="h-[50px] border rounded-[10px] mx-[20px] justify-center items-center border-[#3BB855] mt-[12px]" >
                    <CustomText className="text-[#3BB855] text-[14px] font-[500] leading-[16.94px] ">Add new product</CustomText>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
     );
}
 
export default AddProductScreen;