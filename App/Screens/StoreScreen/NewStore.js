import { View, Text, SafeAreaView, TextInput } from "react-native";

const NewStore = ({navigation}) => {

    return ( 
        <SafeAreaView className='flex-1 bg-white '>
            <View className="mt-[12px] mx-[20px]">
                <View className="flex-row w-[138px] justify-between ">
                    <View className="h-[30px] w-[30px] bg-[#F1F1F1] rounded-full "></View>
                    <Text className="font-[500] text-[18px] leading-[21.78px]  ">New Store</Text>
                </View>

                <View className=" mt-[20px] text-[]">
                    <Text>Enter details for new store below. Details can be edited in the settings tab</Text>
                </View>

                <View>
                    <Text>Name</Text>
                    <TextInput />
                </View>
            </View>
        </SafeAreaView>
     );
}
 
export default NewStore;