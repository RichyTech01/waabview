import { View, Text, SafeAreaView, Pressable, TouchableOpacity, Image, ImageBackground, ScrollView, FlatList } from "react-native";
import { useState } from "react";


import Header from "../../../Common/Header";
import UnPublishedProductList from "../../../Component/StoreUi/UnPublishedUi/UnPublishedProductList";
import UnPublishedOrderList from "../../../Component/StoreUi/UnPublishedUi/UnPublishedOrderList";
import UnpublishedDeliveryList from "../../../Component/StoreUi/UnPublishedUi/UnpublishedDeliveryList";
import UnPublishedCustomize from "../../../Component/StoreUi/UnPublishedUi/UnPublishedCustomize";



const AddIcon = require('../../../Assets/AddIcon.png')
const ProductImage = require('../../../Assets/Rectangle 107.png')
const Img = require('../../../Assets/Group 4.png')


const StoreDetailsScreen = ({navigation, route}) => {

        const [selectedCategory, setSelectedCategory] = useState('Products');

        const handleCategoryPress = (category) => {
            setSelectedCategory(category);
         };    

        const {item} = route.params;

    return ( 
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-row items-center justify-between">
                <Header label={item.name}/>
                <Pressable className="mr-[20px] border-[0.7px] border-[#3BB855] rounded-[30px] h-[25px] w-[62px] justify-center items-center " >
                    <Text className=" text-[#3BB855] text-[12px] leading-[14.52px] ">publish</Text>
                </Pressable>
            </View>

            <View className="mx-[20px] mt-[20px] flex-row justify-between space-x-3 py-2">
                <TouchableOpacity onPress={()=> handleCategoryPress('Products')} className="w-[20%] h-[28px] items-center justify-between ">
                    <Text className={`text-[12px] text-[#00000080]  ${selectedCategory=== 'Products' && 'text-black'}`}>Products</Text>
                    <View className={`bg-[#CFCFCF] h-[3px] w-[93px] rounded-[4px] ${selectedCategory === 'Products' && 'bg-[#3BB855]' } `}></View>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=> handleCategoryPress('Orders')} className="w-[20%] h-[28px] items-center justify-between ">
                    <Text className={`text-[12px] text-[#00000080]  ${selectedCategory=== 'Orders' && 'text-black'}`}>Orders</Text>
                    <View className={`bg-[#CFCFCF] h-[3px] w-[93px] rounded-[4px] ${selectedCategory === 'Orders' && 'bg-[#3BB855]' } `}></View>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=> handleCategoryPress('Delivery')} className="w-[20%]  h-[28px] items-center justify-between ">
                    <Text className={`text-[12px] text-[#00000080]  ${selectedCategory=== 'Delivery' && 'text-black'}`}>Delivery</Text>
                    <View className={`bg-[#CFCFCF] h-[3px] w-[93px] rounded-[4px] ${selectedCategory === 'Delivery' && 'bg-[#3BB855]' } `}></View>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=> handleCategoryPress('Customize')} className="w-[20%]  h-[28px] items-center justify-between ">
                    <Text className={`text-[12px] text-[#00000080]  ${selectedCategory=== 'Customize' && 'text-black'}`}>Customize</Text>
                    <View className={`bg-[#CFCFCF] h-[3px] w-[93px] rounded-[4px] ${selectedCategory === 'Customize' && 'bg-[#3BB855]' } `}></View>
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