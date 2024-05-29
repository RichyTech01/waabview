import React, { useState, useCallback, useEffect, } from 'react';
import { View, TouchableOpacity, StyleSheet, Modal, Text, SafeAreaView, TextInput, KeyboardAvoidingView } from 'react-native';
import { GiftedChat, Send, Bubble, Actions } from 'react-native-gifted-chat';
import { FontAwesome } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker'
import SmallText from '../../Common/SmallText';
import ChatHeader from '../../Component/ChatUi/ChatHeader';

import ImgPicker from '../../Assets/Svg/ChatPickImg.svg'

const suggestions = ['Suggestion 1', 'Suggestion 2', 'Suggestion 3'];

const ChatScreen = ({ navigation, route }) => {
  const { name } = route.params;
  const [messages, setMessages] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [text, setText] = useState('');


  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: `Hi ${name}, how can I help you?`,
        createdAt: new Date(),
        user:{
          _id:2, 
          name:'sne'
        }
      },
    ]);
  }, []);

  const onSend = useCallback((newMessages = []) => {
    setMessages((previousMessages) => GiftedChat.append(previousMessages, newMessages));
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
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    

    if (!result.canceled) {
      onSend([
        {
          _id: Math.random().toString(),
          createdAt: new Date(),
          user: { _id: 1, name: 'User' },
          image: result.uri,
        },
      ]);
    }
  };

             // BOTTOM MESSAGE INPUT 

  const renderInputToolbar = (props) => (
  <View className="bg-white h-[69] justify-center mt-">
       <View className="flex-row items-center justify-between mx-[20] space-x-[2%] ">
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
    <Bubble
      {...props}
      wrapperStyle={{
        right: {
          backgroundColor: 'white',
          textAlign: 'right',  
        },
        left: {
          backgroundColor: 'black',
          borderRadius:'100%'

      },
      }}
      textStyle={{
        right: {
          color: 'yellow',
        },
        left: {
          color: 'yellow',
        },
      }}
    />
  );

  const renderMessage = (props) => {
    return <Bubble {...props}  />;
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
    <Modal visible={showSuggestions} transparent={true} animationType="slide">
      <View style={styles.suggestionsContainer}>
        {suggestions.map((suggestion) => (
          <TouchableOpacity
            key={suggestion}
            onPress={() => handleSuggestionPress(suggestion)}
            style={styles.suggestionItem}
          >
            <Text style={styles.suggestionText}>{suggestion}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </Modal>
  );

  return (
    <SafeAreaView className=" flex-1 bg-white  ">
      <View className="flex-1 ">
       <View className="h-[6.7%] border-b border-[#EFEFEF]">
          <ChatHeader navigation={navigation}  name={name} />
       </View>

    <View className=" bg-[#E9FBFF] h-[90%]">
      {renderSuggestions()}
      <GiftedChat
        className="flex-1 bg-black "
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
        onInputTextChanged={handleTextChange}
        renderMessageImage={pickImage}
        renderMessage={renderMessage}
      />
    </View>
    </View>
    </SafeAreaView>

  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  sendButton: {
    marginBottom: 5,
    marginRight: 5,
  },
  suggestionsContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    // backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  suggestionItem: {
    backgroundColor: 'white',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  suggestionText: {
    fontSize: 16,
  },
});

export default ChatScreen;