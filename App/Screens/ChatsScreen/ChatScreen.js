import React, { useState, useCallback, useEffect, useRef } from 'react';
import { View, SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { GiftedChat } from 'react-native-gifted-chat';
import ChatHeader from '../../Component/ChatUi/ChatHeader';
import SuggestionsModal from '../../Component/ChatUi/SuggestionsModal';
import InputToolbar from '../../Component/ChatUi/InputToolbar';
import MessageImage from '../../Component/ChatUi/MessageImage';
import MessageBubble from '../../Component/ChatUi/MessageBubble';


const suggestions = ['Nice hearing from you, share more details about your complaints here.', 'Suggestion 2', 'Suggestion 3'];

const ChatScreen = ({ navigation, route }) => {
  const { name } = route.params;
  const [messages, setMessages] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [text, setText] = useState('');
  const [selectedMessageId, setSelectedMessageId] = useState(null);
  const messageRefs = useRef({});

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        createdAt: new Date(),
        text: `Hi ${name}, how can I help you?`,
        user: {
          _id: 2,
          name: 'sne',
        },
      },
      {
        _id: 2,
        createdAt: new Date(),
        text: `Hi ${name}, how can I help you?`,
        user: {
          _id: 1,
          name: 'sne',
        },
      },
    ]);
  }, []);

  const onSend = useCallback((newMessages = []) => {
    setMessages(previousMessages => [...previousMessages, ...newMessages]);
  }, []);

  const handleLongPress = ( message) => {
    setSelectedMessageId(message._id);
  };

  const handleTextChange = (newText) => {
    setText(newText);
    if (newText.startsWith('/')) {
      setShowSuggestions(true);
    }
  };

  const renderMessage = (props) => {
    return (
      <View
        ref={(ref) => {
          if (ref && props.currentMessage._id === selectedMessageId) {
            messageRefs.current[props.currentMessage._id] = ref;
          }
        }}
      >
        <MessageBubble
          {...props}
          selectedMessageId={selectedMessageId}
          onLongPress={handleLongPress}
        />
      </View>
    );
  };

  return (
    <View className="flex-1 ">
      <SafeAreaView className="flex-1 bg-white">
        <KeyboardAvoidingView className="flex-1" behavior='height'>
        <View className=' flex-1'>
          <View className='h-[6.7% border-b-[#EFEFEF] '>
            <ChatHeader navigation={navigation} name={name} />
          </View>
         
          <View className=" bg-[#E9FBFF]  flex-1">
            
            <SuggestionsModal
              showSuggestions={showSuggestions}
              setShowSuggestions={setShowSuggestions}
              suggestions={suggestions}
              onSend={onSend}
            />

            <GiftedChat
              messages={messages}
              onSend={(messages) => onSend(messages)}
              user={{ _id: 1 }}
              renderInputToolbar={(props) => (
                <InputToolbar
                  text={text}
                  handleTextChange={handleTextChange}
                  setText={setText}
                  onSend={onSend}
                  {...props}
                />
              )}
              text={text}
              inverted={false}
              renderMessageImage={(props) => <MessageImage {...props} />}
              renderMessage={renderMessage}
            />
          </View>
        </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
 
});

export default ChatScreen;


