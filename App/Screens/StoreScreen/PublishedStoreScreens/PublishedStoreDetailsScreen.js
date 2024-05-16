import { View, Text, TouchableOpacity, SafeAreaView,  Image,  } from "react-native";
import { useState } from "react";


import PublishedOrderList from "../../../Component/StoreUi/Published/PublishedOrder/PublishedOrderList";
import PublishedProductList from "../../../Component/StoreUi/Published/PublishedProduct/PublishedProductList";
import PublishedCustomizeList from "../../../Component/StoreUi/Published/PublishedCustomized/PublishedCustomizeList";
import PublishedDeliveryList from "../../../Component/StoreUi/Published/PublishedDelivery/PublishedDeliveryList";

import Header from "../../../Common/Header";


const PublishedStoreDetailsScreen = ({navigation}) => {

        const [selectedCategory, setSelectedCategory] = useState('Products');

        const handleCategoryPress = (category) => {
            setSelectedCategory(category);
          };    
    
        // const {item} = route.params;
    
        return ( 
            <SafeAreaView className="flex-1 bg-white">
                <View className="flex-row items-center justify-between">
                    <Header label={"Levi Interior "}/>
                    <TouchableOpacity className="mr-[20px] border-[0.7px] border-[#FB3636] rounded-[30px] h-[25px] px-[10px] py-[5px] justify-center items-center " >
                        <Text className="  text-[12px] leading-[14.52px]  text-[#FB3636]">Un-Publish</Text>
                    </TouchableOpacity>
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
                     {selectedCategory === 'Products' && <PublishedProductList /> }
                     {selectedCategory === 'Orders' && <PublishedOrderList /> } 
                     {selectedCategory === 'Delivery' && <PublishedDeliveryList /> } 
                     {selectedCategory === 'Customize' && <PublishedCustomizeList /> } 
                    
                </View>
                
    
           
    
            </SafeAreaView>
         );
    }
 
export default PublishedStoreDetailsScreen;