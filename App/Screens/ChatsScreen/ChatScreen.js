import React, { useState, useCallback, useEffect, } from 'react';
import { View, TouchableOpacity, StyleSheet, Modal, Text, SafeAreaView, TextInput, Image, Pressable } from 'react-native';
import { GiftedChat, Send, Bubble, Actions } from 'react-native-gifted-chat';
import { FontAwesome } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker'
import SmallText from '../../Common/SmallText';
import ChatHeader from '../../Component/ChatUi/ChatHeader';
import { BlurView } from 'expo-blur';



import ImgPicker from '../../Assets/Svg/ChatPickImg.svg'

const suggestions = ['Nice hearing from you, share more details about your complaints here.', 'Suggestion 2', 'Suggestion 3'];

const ChatScreen = ({ navigation, route }) => {
  const { name } = route.params;
  const [messages, setMessages] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [text, setText] = useState('');
  const [selectedMessage, setSelectedMessage] = useState(null); 
  const [menuVisible, setMenuVisible] = useState(false); 


  useEffect(() => {
    setMessages([
      {
        _id: 1,
          createdAt: new Date(),
          text: `Hi ${name}, how can I help you?`,
        user:{
          _id:2, 
          name:'sne'
        }
      },
    ]);
  }, []);

  const onSend = useCallback((newMessages = []) => {
    setMessages(previousMessages => [...previousMessages, ...newMessages]);
  }, []);


  const handleSendPress = () => {
    if (text.trim()) {
      onSend([
        {
          _id: Math.random().toString(),
          text: text.trim(),
          createdAt: new Date(),
          user: { _id: 1, name: 'User' },
        },
      ]);
      setText('');
    }
  };


  const pickImage = async () => {
    let permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissionResult.granted === false) {
      alert("Permission to access camera roll is required!");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      aspect: [4, 3],
      quality: 1,
      allowsMultipleSelection:true
        });
    

        if (!result.cancelled) {
          result.assets.forEach((asset) => {
            onSend([
              {
                _id: Math.random().toString(),
                user: { _id: 1, name: 'User' },
                createdAt: new Date(),
                image: asset.uri,
              },
            ]);
          });
        }
      };

             // BOTTOM MESSAGE INPUT 

  const renderInputToolbar = (props) => (
<View className="bg-white  justify-cente flex-1  ">
       <View className="flex-row items-center justify-between mx-[20] space-x-[2%] h-[69]">
        <View className="w-[12%] ">
          <TouchableOpacity onPress={pickImage} className="bg-[#F0EFF4] rounded-full justify-center items-center border-[#DDDCE6] border w-[40] h-[40] ">
              <ImgPicker />
          </TouchableOpacity>
        </View>

        <View className="w-[72%] ">
          <TextInput 
             placeholder='Type / for shortcuts'
             placeholderTextColor={"#00000099"}
             className="bg-[#F0EFF4] rounded-[20px] h-[40] border border-[#DDDCE6] w-full pl-3 text-[12px] leading-[14.52px] " 
             value={text} onChangeText={(newText) => handleTextChange(newText)}
          /> 
        </View>
      
        <View className="w-[12%] items-end ">
          <TouchableOpacity className="bg-[#F0EFF4] rounded-full justify-center items-center border-[#DDDCE6] border w-[40] h-[40] " onPress={handleSendPress}>
            <Text>send</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderSend = (props) => (
    <Send {...props}>
      <View style={styles.sendButton}>
        <FontAwesome name="send" size={24} color="blue"/>
      </View>
    </Send>
  );

  const renderBubble = (props) => (
    <Bubble {...props}/>
  );
  

// date messages was sent 

  const renderMessage = (props) => {
    const { currentMessage, previousMessage } = props;
    const currentDate = new Date(currentMessage.createdAt);
    const previousDate = previousMessage ? new Date(previousMessage.createdAt) : null;

    const isToday = (date) => {
      const today = new Date();
      return date.getDate() === today.getDate() &&
             date.getMonth() === today.getMonth() &&
             date.getFullYear() === today.getFullYear();
    };

    const isYesterday = (date) => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      return date.getDate() === yesterday.getDate() &&
             date.getMonth() === yesterday.getMonth() &&
             date.getFullYear() === yesterday.getFullYear();
    };

    const formatDateHeader = (date) => {
      if (isToday(date)) {
        return "Today";
      } else if (isYesterday(date)) {
        return "Yesterday";
      } else {
        return date.toDateString();
      }
    };

    const showDateHeader = !previousDate || formatDateHeader(currentDate) !== formatDateHeader(previousDate);

    return (
      <View className="">
        {showDateHeader && (
          <View className="mx-auto mt-2 mb-2">
            <Text className="text-[#00000080] text-[10px] leading-[12.1px]">{formatDateHeader(currentDate)}</Text>
          </View>
        )}

        {currentMessage.image ? (
          <Bubble 
            wrapperStyle={{
              right:{
                backgroundColor:'none', 
                borderRadius:16,
                marginRight:20,
                marginVertical:5
              },
              left:{
                backgroundColor:'none',
                borderRadius:16,
                marginRight:20,
                marginVertical:5
              }
            }}
               {...props}
               />
        ) : (
        <Bubble
          {...props}
          wrapperStyle={{
            right: {
              backgroundColor: "#C8F8D2",
              marginRight: 20,
              marginVertical:5,
              borderBottomRightRadius:0,
              borderTopRightRadius:10,
              borderTopLeftRadius:10,
              borderBottomLeftRadius:10,
            },
            left: {
              backgroundColor: "white",
              borderWidth: 1,
              borderBottomLeftRadius:0,
              borderColor: '#EFEFEF',
              marginLeft: 20,
              marginVertical:5,
            },
          }}
          textStyle={{
            right: {
              color: '#000000CC',
              fontSize: 12,
              lineHeight: 18
            }, 
            left: {
              color: '#000000E5',
              fontSize: 12,
              lineHeight: 18
            }
          }}
          timeTextStyle={{
            right: {
              display: 'none'
            },
            left: {
              display: 'none'
            }
          }}
          
        />
      )}
      </View>
    );
  };
  
  const renderMessageImage = (props) => {
    const { currentMessage } = props;
    return (
      <View >
        <Image
          source={{ uri: currentMessage.image }}
          style={{ width: 223, height: 207, borderRadius: 10 }}
        />
      </View>
    );
  };
  
  const renderActions = (props) => (
    <Actions
      {...props}
      icon={() => 
         <View className="bg-[#F0EFF4] rounded-full justify-center items-center border-[#DDDCE6] border w-[40] h-[40] ml-[20] ">
            <ImgPicker />
        </View>
      }
      onPressActionButton={pickImage}
    />
  );

  const handleTextChange = (newText) => {
    setText(newText);
    if (newText.startsWith('/')) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionPress = (suggestion) => {
    setShowSuggestions(false);
    onSend([
      {
        _id: Math.random().toString(),
        text: suggestion,
        createdAt: new Date(),
        user: { _id: 1, name: 'User' },
      },
    ]);
  };

  const renderSuggestions = () => (
    <Modal visible={showSuggestions} onDismiss={() => setShowSuggestions(showSuggestions)} transparent={true} animationType="slide">
      <Pressable className="flex-1 justify-end bottom-16 bg-[#0000004D] "  onPress={() => setShowSuggestions(false)}> 
      <View className=" bg-white rounded-t-[20px] pb-7">
      <View className="bg-[#CACACA] h-[4px] w-[63px] my-3 mx-auto rounded-[3px] "/>
        {suggestions.map((suggestion) => (
          <TouchableOpacity
            key={suggestion}
            className="mt-2 bg-[#C8FED3] rounded-[10px]  mx-[20] " 
            style={{alignSelf:'flex-end'}}
            onPress={() => handleSuggestionPress(suggestion)}
          >
            <Text className=" p-[10px] text-right rounded-[10px] text-[#000000CC] text-[12px] leading-[18px] ">{suggestion}</Text>
          </TouchableOpacity>
        ))}
        </View>
      </Pressable>
    </Modal>
  );


 
  return (
    <SafeAreaView className=" flex-1 bg-white  ">
      <View className="flex-1 ">
       <View className="h-[6.7%] border-b border-[#EFEFEF]">
          <ChatHeader navigation={navigation} name={name} />
       </View>

    <View className=" bg-[#E9FBFF] flex-1 ">
      {renderSuggestions()}
      <GiftedChat
        messages={messages}
        onSend={(messages) => onSend(messages)}
        user={{
          _id: 1,
        }}
        renderInputToolbar={renderInputToolbar}
        renderSend={renderSend}
        renderActions={renderActions}
        renderBubble={renderBubble}
        text={text}
        inverted={false}
        onInputTextChanged={handleTextChange}
        renderMessageImage={renderMessageImage}
        renderMessage={renderMessage}
      />
    </View>
    </View>
    </SafeAreaView>

  );
};

const styles = StyleSheet.create({

  
});

export default ChatScreen;