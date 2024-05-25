import { View, SafeAreaView, Pressable, TouchableOpacity, Image, ImageBackground, ScrollView, FlatList } from "react-native";
import { useState } from "react";


import CustomText from "../../../Common/CustomText";
import SmallText from "../../../Common/SmallText";
import Header from "../../../Common/Header";
import UnPublishedProductList from "../../../Component/StoreUi/UnPublishedUi/UnPublishedProductList";
import UnPublishedOrderList from "../../../Component/StoreUi/UnPublishedUi/UnPublishedOrderList";
import UnpublishedDeliveryList from "../../../Component/StoreUi/UnPublishedUi/UnpublishedDeliveryList";
import UnPublishedCustomize from "../../../Component/StoreUi/UnPublishedUi/UnPublishedCustomize";



const AddIcon = require('../../../Assets/Icons/AddIcon.png')
const ProductImage = require('../../../Assets/Icons/Rectangle 107.png')
const Img = require('../../../Assets/Icons/Group 4.png')


const StoreDetailsScreen = ({navigation,}) => {

        const [selectedCategory, setSelectedCategory] = useState('Products');

        const handleCategoryPress = (category) => {
            setSelectedCategory(category);
         };    


    return ( 
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-row items-center justify-between">
                <Header label={'Levi Interior'}/>
                <Pressable className="mr-[20px] border-[0.7px] border-[#3BB855] rounded-[30px] h-[25px] w-[62px] justify-center items-center " >
                    <SmallText className=" text-[#3BB855] text-[12px] leading-[14.52px] ">publish</SmallText>
                </Pressable>
            </View>

            <View className="mx-[20px] mt-[10px] flex-row justify-between ">
                <TouchableOpacity onPress={()=> handleCategoryPress('Products')} className="w-[23%] h-[28px] items-center justify-between ">
                    <SmallText className={`text-[12px] text-[#00000080]  ${selectedCategory=== 'Products' && 'text-black'}`}>Products</SmallText>
                    <View className={`bg-[#CFCFCF] h-[3px] w-[100%] rounded-[4px] ${selectedCategory === 'Products' && 'bg-[#3BB855]' } `}></View>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=> handleCategoryPress('Orders')} className="w-[23%] h-[28px] items-center justify-between ">
                    <SmallText className={`text-[12px] text-[#00000080]  ${selectedCategory=== 'Orders' && 'text-black'}`}>Orders</SmallText>
                    <View className={`bg-[#CFCFCF] h-[3px] w-[100%] rounded-[4px] ${selectedCategory === 'Orders' && 'bg-[#3BB855]' } `}></View>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=> handleCategoryPress('Delivery')} className="w-[23%]  h-[28px] items-center justify-between ">
                    <SmallText className={`text-[12px] text-[#00000080]  ${selectedCategory=== 'Delivery' && 'text-black'}`}>Delivery</SmallText>
                    <View className={`bg-[#CFCFCF] h-[3px] w-[100%] rounded-[4px] ${selectedCategory === 'Delivery' && 'bg-[#3BB855]' } `}></View>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=> handleCategoryPress('Customize')} className="w-[23%]  h-[28px] items-center justify-between ">
                    <SmallText className={`text-[12px] text-[#00000080]  ${selectedCategory=== 'Customize' && 'text-black'}`}>Customize</SmallText>
                    <View className={`bg-[#CFCFCF] h-[3px] w-[100%] rounded-[4px] ${selectedCategory === 'Customize' && 'bg-[#3BB855]' } `}></View>
                </TouchableOpacity>
            </View>

            <View className="">
                {selectedCategory === 'Products' && <UnPublishedProductList /> }
                {selectedCategory === 'Orders' && <UnPublishedOrderList /> }
                {selectedCategory === 'Delivery' && <UnpublishedDeliveryList /> }
                {selectedCategory === 'Customize' && <UnPublishedCustomize /> }
                
            </View>


        <TouchableOpacity  className="h-[50px] w-[50px] bg-[#3BB855] rounded-full absolute bottom-0 right-0 mb-[70] justify-center items-center mr-[20] border border-[#3BB855]" onPress={() => navigation.navigate('AddProductS')} >
            <Image source={AddIcon} />
        </TouchableOpacity>

        </SafeAreaView>
     );
}
 
export default StoreDetailsScreen;