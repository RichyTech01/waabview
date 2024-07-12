import { View, Image, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";

import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import ProductImg from '../../Assets/Svg/ProductImg.svg'

const RecentOrderData = [
    {id:1, name: 'John Davidson', amount: '₦675,000', date:'12th April, 2024', status: 'pending' },
    {id:2, name: 'Ifeanyi Ahumareze', amount: '₦675,000', date:'12th April, 2024', status: 'pending' },
    {id:3, name: 'Kingston Justin', amount: '₦675,000', date:'12th April, 2024', status: 'In-transit' }
]

const sideArrow = require('../../Assets/Icons/Vector (9).png')


const RecentOrder = () => {
    const navigation = useNavigation();

    const isData = true

    return ( 
        <View className="">
            {isData ? (
                <View>
            {RecentOrderData.map((item) => {
                return (
                    <Pressable key={item.id} className="border border-[#EFEFEF] rounded-[7px] h-[64px] bg-white flex-row items-center p-2 justify-between mt-[5]" onPress={() => navigation.navigate('PublishedOrderDetailsS')}>
                    <View className="flex-row items-center justify-between">
                     <View className="w-[39] h-[39] ">
                        <ProductImg/>
                     </View>

                    <View className="ml-[10] h-[40px] justify-between max-w-[253px] w-[100%] "> 
                        <SmallText className="text-[14px] leading-[16.94px] ">{item.name}</SmallText>
                        <View className='flex-row justify-between w-[85%'>
                            <SmallText className="text-[#464646] leading-[14.52px] text-[12px] ">{item.amount}</SmallText>
                            <SmallText className="text-[#464646] leading-[14.52px] text-[12px] ">{item.date}</SmallText>
                            <SmallText className={`text-[12px] leading-[14.52px] ${item.status === 'pending' ? 'text-[#FF0000]': 'text-[#3BB855]'} `}>{item.status}</SmallText>
                        </View>
                    </View>
                  </View>

                    <View className=" items-end justify-center h-[40px] w-[40]" >
                       <Image source={sideArrow} tintColor={'#00000080'} />
                    </View>
                </Pressable>
                )
            })}
            </View>
        ) : (
              <View className="mx-auto items-center mt-[60] h-[24px] justify-between w-[256px]">
                <CustomText className="font-[500] text-[12px] leading-[14.52px] text-center">No order yet</CustomText>
                <SmallText className="text-[#00000099] text-[10px] font-[400] leading-[12.1px]  text-center">You haven&apos;t received an order yet. Orders will be listed here once they come in</SmallText>
               </View>     
          )}
        </View>
     );
}
 
export default RecentOrder;
