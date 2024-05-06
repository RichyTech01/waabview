import { View, Text, SafeAreaView, Pressable, Platform, Image, StatusBar } from "react-native";
import Input from "../../Common/TextInput";
import Button from "../../Common/button";


const backArrow = require('../../Assets/backArrow.png')

const NewStore = ({navigation}) => {
    

    return ( 
        <SafeAreaView className='flex-1 bg-white '>
            <StatusBar backgroundColor={"white"}/>
            <View className="mt-[12px]  flex-1">
                <View className={`mx-[20px] flex-row justify-between items-center py-[5] ${Platform.OS ==='android'? 'w-[125px]': "w-[140px] "} `}>
                    <Pressable className="h-[30px] w-[30px] bg-[#F1F1F1] rounded-full justify-center items-center" onPress={() => navigation.navigate('CreateAccount')}>
                        <Image source={backArrow}/>
                    </Pressable>
                    <Text className={`font-[500] text-[18px] leading-[21.78px]`}>New Store</Text>
                </View>

                <View className=" mt-[20px] text-[] mx-[20px]">
                    <Text className="text-[#000000CC] text-[12px] leading-[18px] ">Enter details for new store below. Details can be edited in the settings tab</Text>
                </View>

                <View className="mt-[20px]">
                    <Input
                     label={"name"}
                     placeholder={"Enter your shop front name ..."} 
                     />
                </View>

                <View className="mt-[20px]">
                    <Input
                     label={"Currency"}
                     placeholder={"Select currency "} 
                     />
                </View>

                <View className="mt-[20px]">
                    <Input
                     label={"Store link"}
                     placeholder={"shopfront.waabot.com/"} 
                     />
                </View>

                <View>
                    <Button name={"Create store"}/>
                </View>
            </View>
        </SafeAreaView>
     );
}
 
export default NewStore;