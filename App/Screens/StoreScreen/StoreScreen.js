import { View, Text, SafeAreaView,Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const AddIcon = require('../../Assets/AddIcon.png')

const StoreScreen = () => {

    const navigation = useNavigation();

    return ( 
        <SafeAreaView className="flex-1  ">
            <View className="mt-[12] h-[80px] justify-between mx-[20px]">
              <Text className="font-[500] text-[18px] leading-[21px] ">stores</Text>

               <View className="flex-row justify-between ">
                    <View className="w-[48.5%] border-b-[4px] border-b-[#3BB855] items-center h-[26px]">
                    <Text className="text-[12px] leading-[14.52px] ">Published</Text>
                    </View>
                    <View className="w-[48.5%] border-b-[4px] border-b-[#CFCFCF] items-center h-[26px] ">
                    <Text className="text-[12px] leading-[14.52px] ">UnPublished</Text>
                    </View>
               </View> 
            </View>

            <View className="mx-[20px] ">
                <View className="h-[54px] w-[236px] items-center mx-auto mt-[150px] justify-between">
                    <Text className="font-[500] text-[16px] leading-[19.36px] text-center">No published store yet</Text>
                    <Text className=" text-center text-[12px] leaing-[14.52px] text-[#00000099]">You haven&apos;t published a store yet, click the + button below to create one</Text>
                </View>
            </View>

            <TouchableOpacity className="h-[50px] w-[50px] bg-[#3BB855] rounded-full absolute bottom-0 right-0 mb-[30] justify-center items-center mr-[20] border border-[#3BB855]" onPress={() => navigation.navigate('NewStore')} >
                <Image source={AddIcon} />
            </TouchableOpacity>
        </SafeAreaView>
     );
}
 
export default StoreScreen;