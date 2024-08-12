import { View, SafeAreaView, Pressable, Image, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";

import NoData from "../../Common/NoData";
import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import { OrderData } from "../../Data/StoreData";
import ProductImg from "../../Assets/Svg/ProductImg.svg"
import { GetOrderApi } from "../../Api/OrderApi";


const downArrow = require('../../Assets/Icons/DownArrow.png')
const sideArrow = require('../../Assets/Icons/Vector (9).png')


const OrderScreen = () => {

  const navigation = useNavigation()
 const [Order, setOrder] = useState([])
  const getOrder = async () => {
    try {
       const response = await GetOrderApi()
       setOrder(response);

      } catch (error) {
       console.log(error)
    }
  }
 
  useEffect(()=> {
    getOrder()
  })

    return ( 
        <SafeAreaView className={` py-[5]  bg-[#F7F7F7] flex-1`}>
            <View className="mt-[12px] mx-[20px]">
                <CustomText className="text-[18px] leading-[21.78px] font-[500]"> 
                    Orders
                </CustomText>

                <View className="flex-row items-center justify-between mt-[8] py-3">
                        <View>
                           <SmallText>{Order?.length ? Order === 1 ? 'store':'stores' :null}</SmallText>
                        </View>
                        {Order?.length? (
                           <Pressable className="flex-row justify-evenly items-center  bg-[#F1F1F1] rounded-[26px] w-[74px] h-[25px] ">
                           <SmallText className="text-[12] leading-[14.52px] ">sort by</SmallText>
                           <Image source={downArrow}/>
                        </Pressable>
                        ): null}
                       
                  </View>

                  {!Order?.length ? (
                   <View className="mt-[120]">
                  <NoData 
                    label={"No order yet"}
                    noStore={'You havent received an order yet. Orders will be listed here once they come in'}
                  />
                </View> 
              ) : (
                <View className="h-screen">
                  <FlatList  
                     data={Order}
                     renderItem={({item}) => {
                      return(
                        <Pressable className="border border-[#EFEFEF] rounded-[7px] h-[64px] bg-white flex-row items-center pl-2 justify-between mt-[5] flex-1" onPress={() => navigation.navigate('PublishedOrderDetailsS')}>
                        <View className="flex-row items-center justify-between">
                         <View className="w-[39] h-[39] ">
                          <ProductImg />
                         </View>
    
                        <View className="ml-[10] h-[40px] justify-between max-w-[75%] w-[100%] flex-col "> 
                            <SmallText className="text-[14px] font-[400] leading-[16.94px]  ">{item.name}</SmallText>
                            <View className='flex-row justify-between w-[85%'>
                                <SmallText className="text-[#464646] leading-[14.52px] text-[12px] ">{item.amount}</SmallText>
                                <SmallText className="text-[#464646] leading-[14.52px] text-[12px] ">{item.date}</SmallText>
                                <SmallText className={`text-[12px] leading-[14.52px] ${item.status === 'pending' ? 'text-[#FF0000]': 'text-[#3BB855]'} `}>{item.status}</SmallText>
                            </View>
                        </View>
                      </View>
    
                        <View className=" items-end justify-center h-[40px] max-w-[40] w-full absolute right-0 pr-2" >
                           <Image source={sideArrow} tintColor={'#00000080'} />
                        </View>
                    </Pressable>
                      )
                     }}
                    //  key={item.id}
                  />
                  
                  </View>
                  )}

            </View>
        </SafeAreaView>
     );
}
 
export default OrderScreen;