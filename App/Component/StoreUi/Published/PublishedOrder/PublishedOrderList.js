import { View, SafeAreaView, Pressable, Image, FlatList, ImageBackground  } from "react-native";
import { useNavigation } from "@react-navigation/native";
import CustomText from "../../../../Common/CustomText";
import SmallText from "../../../../Common/SmallText";
import NoData from "../../../../Common/NoData";
import { OrderData } from "../../../../Data/StoreData";
import ProductImg from "../../../../Assets/Svg/ProductImg.svg"

const downArrow = require('../../../../Assets/Icons/DownArrow.png')
const sideArrow = require('../../../../Assets/Icons/Vector (9).png')


      const PublishedOrderList = () => {
        const navigation = useNavigation();

           return (  
                 <SafeAreaView className="mx-[20px] ">
                        <View className="flex-row items-center justify-between mt-[8] py-3 ">
                        <View>
                        <SmallText>6 stores</SmallText>
                        </View>

                        <Pressable className="flex-row justify-evenly items-center  bg-[#F1F1F1] rounded-[26px] w-[74px] h-[25px] ">
                        <SmallText className="text-[12] leading-[14.52px] ">sort by</SmallText>
                        <Image source={downArrow}/>
                        </Pressable>
                    </View>
                    {OrderData.length === 0 ? (
                    <View className="mt-[120]">
                    <NoData 
                        label={"No order yet"}
                        noStore={'You havent received an order yet. Orders will be listed here once they come in'}
                    />
                    </View> 
                    ) : (
                    <View className="h-screen">
                    <FlatList  
                        data={OrderData}
                        renderItem={({item}) => {
                        return(
                            <Pressable className="border border-[#EFEFEF] rounded-[7px] h-[64px] bg-white flex-row items-center justify-between mt-[5] pl-2 flex-1" onPress={() => navigation.navigate('PublishedOrderDetailsS')}>
                            <View className="flex-row items-center justify-between">
                            <View className="w-[39] h-[39] ">
                                <ProductImg />
                            </View>

                            <View className="ml-[10] h-[40px] justify-between max-w-[75%] w-[100%]  flex-col "> 
                                <SmallText className="text-[14px] font-[400] leading-[16.94px] ">{item.name}</SmallText>
                                <View className='flex-row justify-between w-[85%'>
                                    <SmallText className="text-[#464646] leading-[14.52px] text-[12px] ">{item.amount}</SmallText>
                                    <SmallText className="text-[#464646] leading-[14.52px] text-[12px] ">{item.date}</SmallText>
                                    <SmallText className={`text-[12px] leading-[14.52px] ${item.status === 'pending' ? 'text-[#FF0000]': 'text-[#3BB855]'} `}>{item.status}</SmallText>
                                </View>
                            </View>
                        </View>

                            <View className=" items-end justify-center h-[40px] max-w-[40] w-full absolute right-0 mr-2" >
                               <Image source={sideArrow} tintColor={'#00000080'} />
                            </View>
                        </Pressable>
                        )
                        }}
                        //  key={item.id}
                    />
                    
                    </View>
                    )}

                    </SafeAreaView>
    );
}
 
export default PublishedOrderList;