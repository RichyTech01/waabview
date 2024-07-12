import { View, Text, TouchableOpacity, SafeAreaView,  Image, StatusBar  } from "react-native";
import { useState, useEffect } from "react";

import SmallText from "../../../Common/SmallText";
import { useRoute } from "@react-navigation/native";
import PublishedOrderList from "../../../Component/StoreUi/Published/PublishedOrder/PublishedOrderList";
import PublishedProductList from "../../../Component/StoreUi/Published/PublishedProduct/PublishedProductList";
import PublishedCustomizeList from "../../../Component/StoreUi/Published/PublishedCustomized/PublishedCustomizeList";
import PublishedDeliveryList from "../../../Component/StoreUi/Published/PublishedDelivery/PublishedDeliveryList";

import Header from "../../../Common/Header";


const PublishedStoreDetailsScreen = () => {

    const route = useRoute();
    const initialCategory = route.params?.category || 'Products';


      useEffect(() => {
        if (route.params?.category) {
          setSelectedCategory(route.params.category);
        }
      }, [route.params?.category]);
    

      const [selectedCategory, setSelectedCategory] = useState(initialCategory);

        const handleCategoryPress = (category) => {
            setSelectedCategory(category);
          };    
    
    
        return ( 
            <SafeAreaView className="flex-1 bg-white mx-[]">
                <StatusBar backgroundColor={"white"}/>
                <View className="flex-row items-center justify-between ">
                    <Header label={"Levi Interior "}/>
                    <TouchableOpacity className="mr-[20px] border-[0.7px] border-[#FB3636] rounded-[30px] h-[25px] px-[10px] py-[5px] justify-center items-center " >
                        <SmallText className="  text-[12px] leading-[14.52px]  text-[#FB3636]">Un-Publish</SmallText>
                    </TouchableOpacity>
                </View>

                <View className="mx-[20px]">
                <View className="mt-[10px] flex-row justify-between items-center   " >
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
    
                    <TouchableOpacity onPress={()=> handleCategoryPress('Customize')} className="w-[23%] h-[28px] items-center justify-between ">
                        <SmallText className={`text-[12px] text-[#00000080]  ${selectedCategory=== 'Customize' && 'text-black'}`}>Customize</SmallText>
                        <View className={`bg-[#CFCFCF] h-[3px] w-[100%] rounded-[4px] ${selectedCategory === 'Customize' && 'bg-[#3BB855]' } `}></View>
                    </TouchableOpacity>
                </View>
                </View>

    
                <View className="">
                     {selectedCategory  === 'Products' && <PublishedProductList /> }
                     {selectedCategory  === 'Orders' && <PublishedOrderList /> } 
                     {selectedCategory  === 'Delivery' && <PublishedDeliveryList /> } 
                     {selectedCategory  === 'Customize' && <PublishedCustomizeList /> } 
                    
                </View>
                
    
           
    
            </SafeAreaView>
         );
    }
 
export default PublishedStoreDetailsScreen;