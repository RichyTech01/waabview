import { View, SafeAreaView, TextInput, Image, Keyboard, TouchableWithoutFeedback, Platform, FlatList} from "react-native";
import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";

const searchIcon = require('../../Assets/Icons/search (1).png')

const ChatScreen = () => {

    const UnreadCount = 1;

    return ( 
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView className="flex-1 bg-white ">
            <View className={` mx-[20px] ${Platform.OS === "ios" ? "mt-[12px]":"mt-[20]"} `}>
               <CustomText className="text-[18px] leading-[21.78px] ">Chats</CustomText>

               <View className="mt-[12px] ">
                <View className="flex-row items-center">
                    <TextInput 
                        placeholder="Search chat ..."
                        className="bg-[#F7F7F7] border border-[#DDDCE6] h-[40px] rounded-[20px] pl-[12] text-[12px] leading-[14.52px] flex-1" 
                        placeholderTextColor={'#0000004D'}
                        selectionColor="green"
                    />
                    <Image className="absolute right-0 mr-[13] " source={searchIcon}/>
                  </View>

                  <FlatList 
                     // data={}
                     // renderItem={()}
                  />
                  
                  <View  className="py-[20px] mt-[10px]"> 
                     <View className="h-[40px] flex-row items-center ">
                        <View className="w-[15%">
                           <View className="h-[40px] w-[40px] rounded-full bg-blue-300 "></View>
                        </View>
                        <View className="w-[85% flex-1 ml-[10px]">
                              <View className="flex-row items-center justify-between py-6">
                                 <View className="min-h-[35px] justify-between max-w-[90%]">
                                    <SmallText className="text-[12px] leading-[14.52px] ">Justin Welsh</SmallText>
                                    <SmallText className="text-[12px] leading-[14.52px] text-[#000000E5] ">Hi, I have a question about my recent order</SmallText> 
                                 </View>
                                 <View className="justify-between  items-center h-[32px] ">
                                    <SmallText className='text-[10px] text-[#00000080] leading-[12.1px] '>2:11</SmallText> 
                                    {UnreadCount > 0 && (
                                        <View className="bg-[#3BB855] rounded-full h-[14px] w-[14px] items-center justify-center">
                                         <SmallText className="text-[8px] leading-[9.68px] text-white font-[500px] ">{UnreadCount === 0 ? '0':UnreadCount}</SmallText> 
                                      </View>
                                    )}
                                  
                                 </View>
                              </View>
                              <View className="bg-[#EFEFEF] h-[1] "/>
                        </View>
                     </View>
                  </View>

                  <View  className="py-[20px] "> 
                     <View className="h-[40px] flex-row items-center ">
                        <View className="w-[15%">
                        <View className="h-[40px] w-[40px] rounded-full bg-blue-200 ">
                        <View className="h-[40px] w-[40px] rounded-full bg-blue-200 ">
                             <View className="w-[12] h-[12] bg-green-500 rounded-full absolute right-0 bottom-0 "/>
                           </View>
                           </View>
                        </View>
                        <View className="w-[85% flex-1 ml-[10px]">
                              <View className="flex-row items-center justify-between py-6">
                                 <View className="min-h-[35px] justify-between max-w-[90%]">
                                    <SmallText className="text-[12px] leading-[14.52px] ">Justin Welsh</SmallText>
                                    <SmallText className="text-[12px] leading-[14.52px] text-[#000000E5] ">Hi, I have a question about my recent order</SmallText> 
                                 </View>
                                 <View className="justify-between  items-center h-[32px] ">
                                    <SmallText className='text-[10px] text-[#00000080] leading-[12.1px] '>2:11</SmallText> 
                                    {UnreadCount > 0 && (
                                        <View className="bg-[#3BB855] rounded-full h-[14px] w-[14px] items-center justify-center">
                                         <SmallText className="text-[8px] leading-[9.68px] text-white font-[500px] ">{UnreadCount === 0 ? '0':UnreadCount}</SmallText> 
                                      </View>
                                    )}
                                  
                                 </View>
                              </View>
                              <View className="bg-[#EFEFEF] h-[1] "/>
                        </View>
                     </View>
                  </View>

                  <View  className="py-[20px] "> 
                     <View className="h-[40px] flex-row items-center ">
                        <View className="w-[15%">
                           <View className="h-[40px] w-[40px] rounded-full bg-blue-200 ">
                             <View className="w-[12] h-[12] bg-green-500 rounded-full absolute right-0 bottom-0 "/>
                           </View>
                        </View>
                        <View className="w-[85% flex-1 ml-[10px]">
                              <View className="flex-row items-center justify-between py-6">
                                 <View className="min-h-[35px] justify-between max-w-[90%]">
                                    <SmallText className="text-[12px] leading-[14.52px] ">Justin Welsh</SmallText>
                                    <SmallText className="text-[12px] leading-[14.52px] text-[#00000099] ">Hi, I have a question about my recent order</SmallText> 
                                 </View>
                                 <View className="justify-between  items-center h-[32px] ">
                                    <SmallText className='text-[10px] text-[#00000080] leading-[12.1px] '>2:11</SmallText> 
                                    {UnreadCount > 1 && (
                                        <View className="bg-[#3BB855] rounded-full h-[14px] w-[14px] items-center justify-center">
                                         <SmallText className="text-[8px] leading-[9.68px] text-white font-[500px] ">{UnreadCount === 0 ? '0':UnreadCount}</SmallText> 
                                      </View>
                                    )}
                                  
                                 </View>
                              </View>
                              <View className="bg-[#EFEFEF] h-[1] "/>
                        </View>
                     </View>
                  </View>
               </View>
          </View>
        </SafeAreaView>
        </TouchableWithoutFeedback>
        
     );
}
 
export default ChatScreen;