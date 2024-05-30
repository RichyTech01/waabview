import { View, SafeAreaView, TextInput, Image, Keyboard, TouchableWithoutFeedback, Platform, TouchableOpacity, FlatList} from "react-native";
import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";

const searchIcon = require('../../Assets/Icons/search (1).png')

const chatList = [
   { id: 1, name: 'Justin Welsh', lastMessage: 'Hi, I have a question about my recent order', unreadCount: 220, time: '2:11' },
   { id: 2, name: 'Banky Welsh', lastMessage: 'Hi, I have a question about my recent order', unreadCount: 0, time: '2:11' },
   { id: 3, name: 'Emmanuel Welsh', lastMessage: 'Hi, I have a question about my recent order', unreadCount: 0, time: '2:11' },
   { id: 4, name: 'Lekan Welsh', lastMessage: 'Hi, I have a question about my recent order', unreadCount: 1, time: '2:11' },
   { id: 5, name: 'Davido ola', lastMessage: 'Hi, I have a question about my recent order', unreadCount: 0, time: '2:11' },
   { id: 6, name: 'wizkid dayo', lastMessage: 'Hi, I have a question about my recent order', unreadCount: 1, time: '2:11' },
   { id: 7, name: 'Justin Welsh', lastMessage: 'Hi, I have a question about my recent order', unreadCount: 1, time: '2:11' },
   { id: 8, name: 'Justin Welsh', lastMessage: 'Hi, I have a question about my recent order', unreadCount: 1, time: '2:11' },
   { id: 9, name: 'Justin Welsh', lastMessage: 'Hi, I have a question about my recent order', unreadCount: 0, time: '2:11' },
]


const ChatScreen = ({navigation, item}) => {
   

   const renderItem = ({item}) => (
      <View  className="py-[20px] mt-[px]"> 
      <TouchableOpacity className="h-[40px] flex-row items-center " onPress={() => navigation.navigate('ChatS', {name:item.name})}>
         <View className="w-[15%">
            <View className="h-[40px] w-[40px] rounded-full bg-blue-300 "></View>
         </View>

         <View className="w-[85% flex-1 ml-[10px]">
               <View className="flex-row items-center justify-between py-6">
                  <View className="min-h-[35px] justify-between max-w-[90%]">
                     <SmallText className="text-[12px] leading-[14.52px] ">{item.name}</SmallText>
                     <SmallText className={`text-[12px] leading-[14.52px] ${item.unreadCount === 0 ? 'text-[#00000099]':'text-[#000000E5] '}`}>Hi, I have a question about my recent order</SmallText> 
                  </View>
                  <View className="justify-between  items-center h-[32px] ">
                     <SmallText className='text-[10px] text-[#00000080] leading-[12.1px] '>2:11</SmallText> 
                     {item.unreadCount > 0 && (
                         <View className="bg-[#3BB855] rounded-full h-[14px] w-[14px] items-center justify-center">
                          <SmallText className={`text-[8px] leading-[9.68px] text-white font-[500px] `}>{item.unreadCount === 0 ? '0':item.unreadCount}</SmallText> 
                       </View>
                     )}
                   
                  </View>
               </View>
               <View className="bg-[#EFEFEF] h-[1] "/>
         </View>
      </TouchableOpacity>
   </View>
   )



    return ( 
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView className="flex-1 bg-white ">
            <View className={` mx-[20px] ${Platform.OS === "ios" ? "mt-[12px]":"mt-[20]"} `}>
               <CustomText className="text-[18px] leading-[21.78px] ">Chats</CustomText>

               <View className="my-[10px] ">
                <View className="flex-row items-center py-2">
                    <TextInput 
                        placeholder="Search chat ..."
                        className="bg-[#F7F7F7] border border-[#DDDCE6] h-[40px] rounded-[20px] pl-[12] text-[12px] leading-[14.52px] flex-1" 
                        placeholderTextColor={'#0000004D'}
                        selectionColor="green"
                    />
                    <Image className="absolute right-0 mr-[13] " source={searchIcon}/>
                  </View>

                  <View className="h-screen ">
                     <FlatList 
                        data={chatList}
                        renderItem={renderItem}
                        showsVerticalScrollIndicator={false}
                     />
                  </View>
                 

               </View>
          </View>
        </SafeAreaView>
        </TouchableWithoutFeedback>
        
     );
}
 
export default ChatScreen;