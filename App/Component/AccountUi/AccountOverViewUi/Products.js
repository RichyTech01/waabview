import { View,  Image } from "react-native";

import CustomText from "../../../Common/CustomText";
import SmallText from "../../../Common/SmallText";

const downArrow = require('../../../Assets/Icons/DownArrow.png')


const Products = () => {
    return ( 
        <View className="h-[195px] border border-[#EFEFEF] bg-white shadow-[#00000014] shadow-md rounded-[10px] p-[21px] justify-between">
        <View className="justify-between items-center flex-row  ">
            <SmallText className="text-[14px] leading-[16.94px] ">Products</SmallText>
            <View className="bg-[#F5F5F5] w-[79px] h-[22px] rounded-[5px] justify-evenly items-center flex-row ">
               <SmallText className="text-[#000000B2] text-[10px] leading-[12.1px] ">This Month</SmallText>
               <Image source={downArrow}/>
            </View>
        </View>

        <View className="justify-between h-[112px]  ">
        <View className="flex-row justify-between ">
           <View className=" h-[39px] w-1/2">
            <View className=" h-[41px] justify-between">
                <SmallText className="text-[#00000099] text-[12px] font-[400] leading-[14.52px] ">Total products</SmallText>
                <View className="flex-row  items-center ">
                    <CustomText className="text-[#000000E5] leading-[19.36px] text-[16px] font-[500] ">774</CustomText>
                  </View>
                </View>
            </View>

            <View className="w-1/2">
                <View className=" h-[41px] justify-between ">
                    <SmallText className="text-[#00000099] text-[12px] font-[400] ">Total products sold</SmallText>
                    <View className="flex-row  items-center ">
                        <CustomText className="text-[#000000E5] leading-[19.36px] text-[16px] font-[500] ">102,829</CustomText>
                    </View>
                </View>
            </View>
        </View>
        
        <View className="">
        <View className="">
                <View className=" h-[41px] justify-between">
                    <SmallText className="text-[#00000099] text-[12px] font-[400] leading-[14.52px] ">Average cost of product</SmallText>
                    <View className="flex-row  items-center ">
                        <CustomText className="text-[#000000E5] leading-[19.36px] text-[16px] font-[500] ">₦456,091</CustomText>
                    </View>
                </View>
            </View>
      </View>
    </View>
    </View>

     );
}
 
export default Products;