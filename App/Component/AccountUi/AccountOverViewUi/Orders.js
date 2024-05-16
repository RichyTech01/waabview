import { View, Text, Image,  } from "react-native";


const downArrow = require('../../../Assets/DownArrow.png')
const PercentArrowUp = require('../../../Assets/ArrowUp.png')


const Orders = () => {
    return ( 
        <View className="h-[195px] border border-[#EFEFEF] bg-white shadow-[#00000014] shadow-md rounded-[10px] p-[21px] justify-between">
        <View className="justify-between items-center flex-row  ">
            <Text className="text-[14px] leading-[16.94px] ">Orders</Text>
            <View className="bg-[#F5F5F5] w-[79px] h-[22px] rounded-[5px] justify-evenly items-center flex-row ">
               <Text className="text-[#000000B2] text-[10px] leading-[12.1px] ">This Month</Text>
               <Image source={downArrow}/>
            </View>
        </View>

        <View className="justify-between h-[112px]  ">
        <View className="flex-row justify-between ">
           <View className=" h-[39px] w-1/2">
            <View className=" h-[41px] justify-between">
                <Text className="text-[#00000099] text-[11px] font-[400] ">Total orders</Text>
                <View className="flex-row items-center">
                    <Text className="text-[#000000E5] leading-[21.78px] text-[18px] font-[500] ">48,476</Text>
                    <View className="bg-[#6B70EB33] rounded-[20px] justify-center items-center ml-[18px] flex-row px-[7px] py-[3px]">
                        <Text className="text-[#4B51EF] text-[8px] leading-[9.68px] ">0%</Text>
                        <Image source={PercentArrowUp}/>
                    </View>
                  </View>
                </View>
            </View>

            <View className="w-1/2">
                <View className=" h-[41px] justify-between ">
                    <Text className="text-[#00000099] text-[11px] font-[400] ">fulfilled orders</Text>
                    <View className="flex-row  items-center ">
                        <Text className="text-[#000000E5] leading-[21.78px] text-[18px] font-[500] ">48,476</Text>
                    </View>
                </View>
            </View>
        </View>
        
        <View>
        <View>
            <View className=" h-[41px] justify-between">
                <Text className="text-[#00000099] text-[11px] font-[400] ">Avg monthly orders</Text>
                <View className="flex-row  items-center ">
                    <Text className="text-[#000000E5] leading-[21.78px] text-[18px] font-[500] ">276</Text>
                </View>
               </View>
            </View>
        </View>
    </View>
    </View>
     );
}
 
export default Orders;